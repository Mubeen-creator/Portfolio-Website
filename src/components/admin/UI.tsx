import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  X,
  ChevronUp,
  ChevronDown,
  Trash2,
  LayoutGrid,
  List,
} from "lucide-react";
export function Heading({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <div className="spread">
      <div>
        <h1>{title}</h1>
        {sub && <p className="mt-2 text-[15px]">{sub}</p>}
      </div>
      {children}
    </div>
  );
}
export function Panel({
  title,
  action,
  children,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="panel stack">
      {title && (
        <div className="spread">
          <h2>{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
export function Modal({
  title,
  close,
  children,
  drawer = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  drawer?: boolean;
}) {
  return (
    <Dialog.Root
      open
      onOpenChange={(v) => {
        if (!v) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/55" />
        <Dialog.Content
          aria-describedby={undefined}
          className={
            "studio fixed z-[81] overflow-y-auto p-6 outline-none " +
            (drawer
              ? "right-0 top-0 h-dvh w-full max-w-md"
              : "left-1/2 top-1/2 max-h-[88dvh] w-[min(94vw,580px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl")
          }
        >
          <div className="spread mb-5">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close className="ico" aria-label="Close">
              <X size={18} />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Field({
  label,
  value,
  on,
  type = "text",
  options,
  placeholder,
  required = false,
}: {
  label: string;
  value: string | number;
  on: (v: string) => void;
  type?: string;
  options?: readonly string[];
  placeholder?: string;
  required?: boolean;
}) {
  const props = {
    value,
    required,
    placeholder,
    onChange: (e: { target: { value: string } }) => on(e.target.value),
  };
  return (
    <label className="field">
      {label}
      {options ? (
        <select {...props}>
          {options.map((v) => (
            <option key={v} value={v}>
              {v || "Select…"}
            </option>
          ))}
        </select>
      ) : type === "area" ? (
        <textarea {...props} />
      ) : (
        <input type={type} {...props} />
      )}
    </label>
  );
}
export function Check({
  label,
  value,
  on,
}: {
  label: string;
  value: boolean;
  on: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => on(e.target.checked)}
      />
      {label}
    </label>
  );
}
export function Tabs({
  options,
  value,
  on,
}: {
  options: string[];
  value: string;
  on: (v: string) => void;
}) {
  return (
    <div className="row">
      {options.map((v) => (
        <button
          key={v}
          className="tab"
          aria-pressed={v === value}
          onClick={() => on(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
export function Views({
  grid,
  on,
}: {
  grid: boolean;
  on: (v: boolean) => void;
}) {
  return (
    <div className="flex">
      {[LayoutGrid, List].map((Icon, i) => (
        <button
          key={i}
          className="tab"
          aria-label={i ? "List view" : "Grid view"}
          aria-pressed={grid === (i === 0)}
          onClick={() => on(i === 0)}
        >
          <Icon size={17} />
        </button>
      ))}
    </div>
  );
}
export function Order({
  index,
  total,
  move,
  remove,
}: {
  index: number;
  total: number;
  move: (d: number) => void;
  remove: () => void;
}) {
  return (
    <div className="flex">
      <button
        className="ico"
        aria-label="Move up"
        disabled={!index}
        onClick={() => move(-1)}
      >
        <ChevronUp size={16} />
      </button>
      <button
        className="ico"
        aria-label="Move down"
        disabled={index === total - 1}
        onClick={() => move(1)}
      >
        <ChevronDown size={16} />
      </button>
      <button className="ico danger" aria-label="Delete" onClick={remove}>
        <Trash2 size={15} />
      </button>
    </div>
  );
}
export function Badge({
  children,
  on = false,
}: {
  children: ReactNode;
  on?: boolean;
}) {
  return <span className={"badge " + (on ? "on" : "")}>{children}</span>;
}
export function Confirm({
  label,
  close,
  run,
}: {
  label: string;
  close: () => void;
  run: () => void;
}) {
  return (
    <Modal title={label + "?"} close={close}>
      <p>This changes only the current development preview.</p>
      <div className="row mt-6">
        <button className="act" onClick={close}>
          Cancel
        </button>
        <button
          className="act danger"
          onClick={() => {
            run();
            close();
          }}
        >
          Confirm
        </button>
      </div>
    </Modal>
  );
}
