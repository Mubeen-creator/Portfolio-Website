import "@tanstack/react-start/server-only";
import {
  S3Client,
  PutObjectCommand,
  UploadPartCommand,
  CreateMultipartUploadCommand,
  CompleteMultipartUploadCommand,
  ListPartsCommand,
  AbortMultipartUploadCommand,
  HeadObjectCommand,
  GetObjectCommand,
  CopyObjectCommand,
  DeleteObjectCommand,
  HeadBucketCommand,
  type Part,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createClient } from "@supabase/supabase-js";
import { requireAdministrator } from "../supabase/server";
import { supabaseConfig } from "../supabase/config";
import type { Database } from "../supabase/database.types";
import {
  command,
  extensions,
  mib,
  signature,
  spec,
  id,
  type Spec,
  type Kind,
  type Stats,
} from "./model";

class Notice extends Error {}
function config() {
  const env = process.env;
  const account = env["R2_ACCOUNT_ID"]?.trim() || "";
  const endpoint =
    env["R2_ENDPOINT"]?.trim().replace(/\/$/, "") ||
    "https://" + account + ".r2.cloudflarestorage.com";
  const accessKeyId = env["R2_ACCESS_KEY_ID"]?.trim() || "",
    secretAccessKey = env["R2_SECRET_ACCESS_KEY"]?.trim() || "";
  const Bucket = env["R2_BUCKET_NAME"]?.trim() || "mubeen-portfolio-media";
  const configured =
    /^[a-f0-9]{32}$/i.test(account) &&
    new RegExp(
      "^https://" +
        account +
        "(?:\\.(?:eu|fedramp))?\\.r2\\.cloudflarestorage\\.com$",
      "i",
    ).test(endpoint) &&
    /^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(Bucket) &&
    !!accessKeyId &&
    !!secretAccessKey;
  function mb(name: string, fallback: number, min = 1, max = 5120) {
    const value = Number(env["R2_" + name + "_MB"]);
    return (
      (Number.isInteger(value) && value >= min && value <= max
        ? value
        : fallback) * mib
    );
  }
  const image = mb("IMAGE", 20);
  const limits = {
    image,
    logo: image,
    video: mb("VIDEO", 2048),
    thumbnail: mb("THUMBNAIL", 10),
    preview: mb("PREVIEW", 100),
  };
  return {
    configured,
    Bucket,
    limits,
    threshold: mb("MULTIPART", 100),
    part: mb("PART", 16, 5, 256),
    connect() {
      if (!configured)
        throw new Notice(
          "Cloudflare R2 configuration is pending. Check the server environment.",
        );
      return new S3Client({
        endpoint,
        region: "auto",
        forcePathStyle: true,
        credentials: { accessKeyId, secretAccessKey },
        requestChecksumCalculation: "WHEN_REQUIRED",
        responseChecksumValidation: "WHEN_REQUIRED",
        maxAttempts: 3,
      });
    },
  };
}
type Session = {
  id: string;
  state: string;
  spec: Spec & { chunk: number };
  media_id: string | null;
  multipart_id: string | null;
  expires_at: string;
};
type FileInfo = {
  key: string | null;
  mime: keyof typeof extensions;
  bytes: number;
  etag: string;
  external?: string;
};
const folders: Record<Kind, string> = {
  image: "projects/gallery",
  video: "projects/videos",
  preview: "projects/previews",
  thumbnail: "projects/thumbnails",
  logo: "branding",
};
function keys(s: Session) {
  const name = id.parse(s.id) + "." + extensions[s.spec.mime];
  return { Key: "temporary/" + name, final: folders[s.spec.kind] + "/" + name };
}
type Admin = Awaited<ReturnType<typeof requireAdministrator>>;
function operations({ client }: Admin) {
  return async function rpc<T>(input: Record<string, unknown>): Promise<T> {
    const { data, error } = await client.rpc("studio_media", { input });
    if (error) {
      const messages: Record<string, string> = {
        busy: "This upload is already being finalized. Retry shortly.",
        stale_record: "This record changed. Refresh and try again.",
        in_use: "Remove all assignments before deleting this file.",
        expired: "Upload expired. Cancel it and select the file again.",
        limit_reached:
          "Upload limit reached. Cancel unused sessions or wait and retry.",
        missing_record: "Record unavailable. Refresh and retry.",
      };
      throw new Notice(
        error.code === "PGRST202"
          ? "Apply media migration 007 first."
          : messages[error.message] ||
              "Media database request failed. Refresh and retry.",
      );
    }
    return data as T;
  };
}
const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};
function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers });
}
export async function manage(request: Request) {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    origin !== new URL(request.url).origin ||
    !request.headers.get("content-type")?.startsWith("application/json") ||
    request.headers.get("x-studio") !== "media"
  )
    return fail("Request denied.", 403);
  const admin = await requireAdministrator().catch(() => null);
  if (!admin) return fail("Please sign in again.", 401);
  const rpc = operations(admin);
  const cfg = config();
  const { Bucket, configured, limits } = cfg;
  const ok = (value: unknown) => Response.json({ value }, { headers });
  try {
    const reader = request.body?.getReader();
    if (!reader) return fail("Missing request.");
    const decoder = new TextDecoder();
    let raw = "",
      length = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > 16384) {
        await reader.cancel();
        return fail("Request too large.", 413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    const parsed = command.safeParse(JSON.parse(raw + decoder.decode()));
    if (!parsed.success)
      return fail(
        "Invalid file, metadata or confirmation. Check the filename and format.",
      );
    const input = parsed.data;
    if (input.op === "stats")
      return ok({ ...(await rpc<Stats>(input)), configured, limits });
    if (input.op === "list" || input.op === "update" || input.op === "delete")
      return ok(await rpc(input));
    const s3 = cfg.connect();
    if (input.op === "test") {
      await s3.send(new HeadBucketCommand({ Bucket }));
      return ok(true);
    }
    async function abort(s: Session) {
      const { Key, final } = keys(s);
      if (s.multipart_id)
        await s3
          .send(
            new AbortMultipartUploadCommand({
              Bucket,
              Key,
              UploadId: s.multipart_id,
            }),
          )
          .catch((e) => {
            if (e.name !== "NoSuchUpload") throw e;
          });
      await s3.send(new DeleteObjectCommand({ Bucket, Key }));
      await s3.send(new DeleteObjectCommand({ Bucket, Key: final }));
      await rpc({ op: "removed", id: s.id });
    }
    if (input.op === "cleanup") {
      const ids = await rpc<string[]>({ op: "pending" });
      for (const token of ids) {
        const row = await rpc<Session>({ op: "session", id: token });
        if (row.state === "open") await rpc({ op: "cancel", id: token });
        if (row.state !== "ready") await abort(row);
      }
      return ok(ids.length);
    }
    if (input.op === "begin") {
      const file = input.spec;
      if (file.bytes > limits[file.kind])
        return fail("File exceeds the configured size limit.");
      const chunk = file.bytes >= cfg.threshold ? cfg.part : 0;
      const s = await rpc<Session>({ op: "begin", spec: { ...file, chunk } });
      if (chunk) {
        const { Key } = keys(s);
        const { UploadId } = await s3.send(
          new CreateMultipartUploadCommand({
            Bucket,
            Key,
            ContentType: file.mime,
          }),
        );
        if (!UploadId) throw Error();
        try {
          await rpc({ op: "multipart", id: s.id, upload: UploadId });
        } catch (e) {
          await s3.send(
            new AbortMultipartUploadCommand({ Bucket, Key, UploadId }),
          );
          throw e;
        }
      }
      return ok({ id: s.id, chunk });
    }
    const s = await rpc<Session>({ op: "session", id: input.id });
    if (input.op === "cancel") {
      if (s.state === "open") await rpc({ op: "cancel", id: s.id });
      if (["open", "cancelled"].includes(s.state)) await abort(s);
      return ok(true);
    }
    if (s.state === "ready" && input.op === "finish") return ok(s.media_id);
    if (s.state !== "open" || Date.parse(s.expires_at) <= Date.now())
      return fail("Upload expired. Start a new upload.");
    const { chunk, ...rest } = s.spec;
    const file = spec.parse(rest);
    const { Key, final } = keys(s);
    const UploadId = s.multipart_id || undefined;
    const params = { Bucket, Key };
    const parts = chunk ? Math.ceil(file.bytes / chunk) : 1;
    if (!!chunk !== !!UploadId || file.bytes > limits[file.kind]) throw Error();
    if (input.op === "sign") {
      if (input.part > parts) return fail("Invalid part.");
      const ContentLength =
        input.part === parts ? file.bytes - (parts - 1) * chunk : chunk;
      const options = {
        expiresIn: 900,
        signableHeaders: new Set(["content-type", "content-length"]),
      };
      const url = UploadId
        ? await getSignedUrl(
            s3,
            new UploadPartCommand({
              ...params,
              UploadId,
              PartNumber: input.part,
              ContentLength,
            }),
            options,
          )
        : await getSignedUrl(
            s3,
            new PutObjectCommand({
              ...params,
              ContentLength,
              ContentType: file.mime,
            }),
            options,
          );
      return ok(url);
    }
    await rpc({ op: "claim", id: s.id });
    try {
      if (UploadId) {
        const uploaded: Part[] = [];
        try {
          let marker: string | undefined;
          do {
            const page = await s3.send(
              new ListPartsCommand({
                ...params,
                UploadId,
                PartNumberMarker: marker,
              }),
            );
            uploaded.push(...(page.Parts ?? []));
            marker = page.IsTruncated ? page.NextPartNumberMarker : undefined;
          } while (marker);
          if (
            uploaded.length !== parts ||
            uploaded.some(
              (p, i) =>
                !p.ETag ||
                p.PartNumber !== i + 1 ||
                p.Size !== (i === parts - 1 ? file.bytes - i * chunk : chunk),
            )
          )
            throw new Notice("Incomplete parts. Retry the upload.");
          await s3.send(
            new CompleteMultipartUploadCommand({
              ...params,
              UploadId,
              MultipartUpload: {
                Parts: uploaded.map(({ PartNumber, ETag }) => ({
                  PartNumber,
                  ETag,
                })),
              },
            }),
          );
        } catch (e) {
          if ((e as Error).name !== "NoSuchUpload") throw e;
        }
      }
      const head = await s3.send(new HeadObjectCommand(params));
      if (
        !head.ETag ||
        head.ContentLength !== file.bytes ||
        head.ContentType !== file.mime
      )
        throw new Notice("Object size or type did not match.");
      const sample = await s3.send(
        new GetObjectCommand({
          ...params,
          Range: "bytes=0-511",
          IfMatch: head.ETag,
        }),
      );
      if (
        !sample.Body ||
        !sample.ContentLength ||
        sample.ContentLength > 512 ||
        !signature(await sample.Body.transformToByteArray(), file.mime)
      )
        throw new Notice(
          "The file signature does not match its format. Cancel and choose a supported file.",
        );
      // A presigned PUT may be replayed. Only the pinned copy can ever be served.
      await s3.send(
        new CopyObjectCommand({
          Bucket,
          Key: final,
          CopySource: Bucket + "/" + Key,
          CopySourceIfMatch: head.ETag,
          MetadataDirective: "REPLACE",
          ContentType: file.mime,
        }),
      );
      const verified = await s3.send(
        new HeadObjectCommand({ Bucket, Key: final }),
      );
      if (
        !verified.ETag ||
        verified.ContentLength !== file.bytes ||
        verified.ContentType !== file.mime
      )
        throw Error();
      const result = await rpc<string>({
        ...input,
        key: final,
        etag: verified.ETag,
      });
      await s3.send(new DeleteObjectCommand(params)).catch(() => undefined);
      return ok(result);
    } catch (e) {
      await rpc({ op: "release", id: s.id }).catch(() => undefined);
      throw e;
    }
  } catch (e) {
    return fail(
      e instanceof Notice
        ? e.message
        : "Media operation failed. Check storage access and retry.",
    );
  }
}

export async function deliver(request: Request, name: string) {
  const denied = () => new Response(null, { status: 404, headers });
  try {
    const privateFile = name.startsWith("private-");
    const token = privateFile ? name.slice(8) : name.split(".")[0];
    if (!id.safeParse(token).success) return denied();
    let info: FileInfo | null;
    if (privateFile) {
      const admin = await requireAdministrator();
      info = await operations(admin)<FileInfo>({ op: "read", id: token });
      if (
        info?.external &&
        /^https:\/\/[^\s\\]+$/.test(info.external) &&
        URL.canParse(info.external)
      )
        return new Response(null, {
          status: 302,
          headers: { ...headers, Location: info.external },
        });
    } else {
      const { endpoint, publishable } = supabaseConfig();
      const db = createClient<Database>(endpoint, publishable, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      });
      info = (await db.rpc("website_file", { token: token! }))
        .data as FileInfo | null;
    }
    if (
      !info?.key ||
      !info.etag ||
      !Object.hasOwn(extensions, info.mime) ||
      !/^(projects\/(videos|gallery|previews|thumbnails)|branding)\/[0-9a-f-]{36}\.(mp4|mov|webm|png|webp|jpg|avif)$/.test(
        info.key,
      )
    )
      return denied();
    if (!privateFile && info.key.split("/").pop() !== name) return denied();
    const range = request.headers.get("range");
    const bad = () =>
      new Response(null, {
        status: 416,
        headers: { ...headers, "Content-Range": "bytes */" + info.bytes },
      });
    if (range && !/^bytes=(\d+-\d*|-\d+)$/.test(range)) return bad();
    const cfg = config();
    if (!cfg.configured) return denied();
    const common = {
      ...headers,
      "Accept-Ranges": "bytes",
      "Content-Type": info.mime,
      "Cross-Origin-Resource-Policy": "same-origin",
      "Content-Disposition":
        privateFile && new URL(request.url).searchParams.has("download")
          ? 'attachment; filename="media.' + extensions[info.mime] + '"'
          : "inline",
    };
    if (request.method === "HEAD")
      return new Response(null, {
        headers: { ...common, "Content-Length": String(info.bytes) },
      });
    const object = await cfg
      .connect()
      .send(
        new GetObjectCommand({
          Bucket: cfg.Bucket,
          Key: info.key,
          IfMatch: info.etag,
          ...(range ? { Range: range } : {}),
        }),
        { abortSignal: request.signal },
      )
      .catch((e) => {
        if (e.$metadata?.httpStatusCode === 416) return null;
        throw e;
      });
    if (!object) return bad();
    if (!object.Body) return denied();
    return new Response(object.Body.transformToWebStream(), {
      status: object.ContentRange ? 206 : 200,
      headers: {
        ...common,
        "Content-Length": String(object.ContentLength),
        ...(object.ContentRange
          ? { "Content-Range": object.ContentRange }
          : {}),
      },
    });
  } catch {
    return denied();
  }
}
