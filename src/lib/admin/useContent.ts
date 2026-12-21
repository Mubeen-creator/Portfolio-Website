import { useRef, useState } from "react";
import { useBlocker } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useStudio } from "@/data/admin/preview";
import {
  readContent,
  writeContent,
  type Change,
  type Section,
  type RecordRow,
  type Values,
} from "./content";

export function useContent<K extends Section>(section: K) {
  return useQuery({
    queryKey: ["content", section],
    enabled: typeof window !== "undefined",
    gcTime: 0,
    retry: false,
    queryFn: async () => {
      const result = await readContent({ data: section }).catch(() => {
        throw Error("Connection interrupted. Please retry.");
      });
      if ("error" in result) throw Error(result.error);
      return result.rows as RecordRow<K>[];
    },
  });
}
export function useSave() {
  const client = useQueryClient(),
    { notify } = useStudio(),
    lock = useRef(false);
  const [busy, set] = useState(false),
    [error, fail] = useState("");
  async function save(data: Change) {
    if (lock.current) return false;
    lock.current = true;
    set(true);
    fail("");
    try {
      const response = await writeContent({ data });
      if ("error" in response) {
        fail(response.error);
        return false;
      }
      notify(data.action === "delete" ? "Record deleted." : "Changes saved.");
      await Promise.all(
        ["content", "portfolio"].map((key) =>
          client.invalidateQueries({ queryKey: [key] }),
        ),
      );
      return true;
    } catch {
      fail("Connection interrupted. Check the saved record before retrying.");
      return false;
    } finally {
      lock.current = false;
      set(false);
    }
  }
  return { busy, save, error, fail };
}
export function useDraft<K extends Section>(
  section: K,
  row: RecordRow<K> | undefined,
  empty: Values[K],
) {
  const [draft, set] = useState<{
    fields: Values[K];
    source: RecordRow<K> | undefined;
  }>();
  const [revision, bump] = useState(0);
  const write = useSave();
  const fields = draft?.fields ?? row?.fields ?? empty;
  const dirty = !!draft;
  const discard = () =>
    !write.busy && (!dirty || window.confirm("Discard unsaved changes?"));
  useBlocker({
    shouldBlockFn: () => !discard(),
    enableBeforeUnload: () => dirty,
  });
  function patch(update: Partial<Values[K]>) {
    set((old) => ({
      fields: { ...(old?.fields ?? fields), ...update },
      source: old ? old.source : row,
    }));
  }
  function reset() {
    set(undefined);
    write.fail("");
    bump((n) => n + 1);
  }
  async function submit() {
    const source = draft ? draft.source : row;
    const ok = await write.save({
      action: "save",
      section,
      id: source?.id ?? null,
      expected: source?.updated_at ?? null,
      fields,
    } as Change);
    if (ok) reset();
    return ok;
  }
  return { ...write, revision, dirty, fields, patch, reset, submit, discard };
}
