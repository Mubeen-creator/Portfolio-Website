import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Modal, Field } from "./UI";
import {
  usePortfolio,
  type useWrite,
  type Project,
} from "@/lib/admin/usePortfolio";
export function Feedback({ error }: { error: string }) {
  return error ? (
    <p role="alert" className="danger">
      {error} {error.includes("sign in") && <a href="/admin/login">Sign in</a>}
    </p>
  ) : null;
}
export function Loading({
  query,
}: {
  query: { error: Error | null; refetch: () => Promise<unknown> };
}) {
  return query.error ? (
    <div>
      <Feedback error={query.error.message} />
      <button className="act" onClick={() => void query.refetch()}>
        Retry
      </button>
    </div>
  ) : (
    <div role="status" className="panel animate-pulse">
      Loading…
      <div className="my-3 h-4 rounded bg-current opacity-10" />
    </div>
  );
}
export function Pages({
  page,
  total,
  on,
  size = 8,
}: {
  page: number;
  total: number;
  on: (n: number) => void;
  size?: number;
}) {
  const pages = Math.max(1, Math.ceil(total / size));
  return (
    <div className="spread">
      <small>
        Page {page} of {pages}
      </small>
      <div className="row">
        <button
          className="act"
          disabled={page <= 1}
          onClick={() => on(page - 1)}
        >
          Previous
        </button>
        <button
          className="act"
          disabled={page >= pages}
          onClick={() => on(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
export function ProjectPicker({
  search,
  render,
}: {
  search?: string;
  render?: (p: Project) => React.ReactNode;
}) {
  const [q, set] = useState(""),
    [page, go] = useState(1);
  const query = usePortfolio({ mode: "search", search: search ?? q, page });
  return (
    <div className="stack">
      {search === undefined && (
        <Field
          label="Search projects"
          value={q}
          on={(v) => {
            set(v);
            go(1);
          }}
        />
      )}
      {!query.data || query.error ? (
        <Loading query={query} />
      ) : (
        <>
          {!query.data.total && <p>No projects found.</p>}
          {query.data.items.map((p) => (
            <div key={p.id}>
              {render ? (
                render(p)
              ) : (
                <Link
                  className="navitem"
                  to="/admin/projects/$projectId/edit"
                  params={{ projectId: p.id }}
                >
                  {p.title} · {p.brand}
                </Link>
              )}
            </div>
          ))}
          {(page > 1 || query.data.total > 8) && (
            <Pages page={page} on={go} total={query.data.total} />
          )}
        </>
      )}
    </div>
  );
}
export function Confirmation({
  label,
  close,
  run,
  write,
  permanent = false,
}: {
  label: string;
  close: () => void;
  run: () => void;
  write: ReturnType<typeof useWrite>;
  permanent?: boolean;
}) {
  return (
    <Modal
      title={label}
      close={() => {
        if (!write.busy) close();
      }}
    >
      <div className="stack">
        <p>
          {permanent
            ? "Deletion is permanent. Shared media will be kept."
            : "You can change this status later."}
        </p>
        <Feedback error={write.error} />
        <div className="row">
          <button className="act" disabled={write.busy} onClick={close}>
            Cancel
          </button>
          <button className="act primary" disabled={write.busy} onClick={run}>
            {write.busy
              ? "Saving…"
              : permanent
                ? "Delete permanently"
                : "Confirm"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
