import { ProjectPicker } from "./Portfolio";
import {
  recoverPassword,
  checkAdmin,
  signIn,
  signOut,
} from "@/lib/supabase/auth";
import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  PanelsTopLeft,
  Tags,
  Images,
  House,
  BriefcaseBusiness,
  UserRound,
  Inbox,
  Settings,
  ArrowUpRight,
  LogOut,
  PanelLeft,
  Search,
  Bell,
  Menu,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import {
  Preview,
  createPreview,
  unread,
  useStudio,
} from "@/data/admin/preview";
import { Modal, Badge, Panel } from "./UI";
import "./admin.css";

const links = [
  ["Overview", "Dashboard", "/admin", LayoutDashboard],
  ["", "Analytics", "/admin/analytics", ChartNoAxesCombined],
  ["Portfolio", "Projects", "/admin/projects", PanelsTopLeft],
  ["", "Categories", "/admin/categories", Tags],
  ["", "Media Library", "/admin/media", Images],
  ["Website", "Homepage", "/admin/homepage", House],
  ["", "Services", "/admin/services", BriefcaseBusiness],
  ["", "About Me", "/admin/about", UserRound],
  ["Communication", "Inquiries", "/admin/inquiries", Inbox],
  ["System", "Settings", "/admin/settings", Settings],
] as const;
function Brand({ mini = false }) {
  return (
    <div className="px-3">
      <strong className="font-display text-xl tracking-tight">
        {mini ? "M" : "MUBEEN"}
        <span className="green">.</span>
      </strong>
      {!mini && <p className="text-xs">Studio Admin</p>}
    </div>
  );
}
function Rail({
  mini = false,
  close,
  profile,
  exit,
}: {
  mini?: boolean;
  close: () => void;
  profile: () => void;
  exit: () => void;
}) {
  const { data } = useStudio();
  const count = data.messages.filter(unread).length;
  function item(name: string, child: React.ReactElement) {
    return mini ? (
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{child}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="right"
            sideOffset={10}
            className="studio z-50 rounded-md px-3 py-2"
          >
            {name}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    ) : (
      child
    );
  }
  return (
    <Tooltip.Provider delayDuration={150}>
      <nav
        aria-label="Studio navigation"
        className={"rail " + (mini ? "mini" : "")}
      >
        <div className="spread">
          <Brand mini={mini} />
          <div className="lg:hidden">
            <button
              onClick={close}
              className="ico"
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div>
          {links.map(([group, label, to, Icon]) => (
            <div key={to}>
              {group && (
                <div className="mt-4">
                  {!mini && <div className="caption">{group}</div>}
                </div>
              )}
              {item(
                label,
                <Link
                  to={to}
                  aria-label={label}
                  onClick={close}
                  activeOptions={{ exact: to === "/admin" }}
                  className="navitem"
                  activeProps={{ className: "active" }}
                >
                  <Icon />
                  {!mini && (
                    <>
                      <span>{label}</span>
                      {label === "Inquiries" && count > 0 && (
                        <small className="ml-auto">{count}</small>
                      )}
                    </>
                  )}
                </Link>,
              )}
            </div>
          ))}
        </div>
        <div className="divider mt-auto">
          {item(
            "View Website",
            <a
              className="navitem"
              href="/"
              target="_blank"
              rel="noreferrer"
              aria-label="View Website"
            >
              <ArrowUpRight />
              {!mini && "View Website"}
            </a>,
          )}
          {item(
            "Admin Profile",
            <button
              className="navitem"
              aria-label="Admin Profile"
              onClick={profile}
            >
              <UserRound />
              {!mini && "Admin Profile"}
            </button>,
          )}
          {item(
            "Sign Out",
            <button className="navitem" aria-label="Sign Out" onClick={exit}>
              <LogOut />
              {!mini && "Sign Out"}
            </button>,
          )}
        </div>
      </nav>
    </Tooltip.Provider>
  );
}
export function AdminLayout() {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    let active = true;
    const verify = async () => {
      if (document.hidden) return;
      const allowed = await checkAdmin().catch(() => false);
      if (active && !allowed) window.location.replace("/admin/login");
    };
    const channel =
      typeof BroadcastChannel === "undefined"
        ? null
        : new BroadcastChannel("studio-session");
    if (channel)
      channel.onmessage = () => window.location.replace("/admin/login");
    const timer = setInterval(verify, 300000);
    window.addEventListener("pageshow", verify);
    document.addEventListener("visibilitychange", verify);
    return () => {
      active = false;
      channel?.close();
      clearInterval(timer);
      window.removeEventListener("pageshow", verify);
      document.removeEventListener("visibilitychange", verify);
    };
  }, []);
  async function logout() {
    setLeaving(true);
    try {
      const revoked = await signOut();
      if (typeof BroadcastChannel !== "undefined") {
        const channel = new BroadcastChannel("studio-session");
        channel.postMessage("logout");
        channel.close();
      }
      window.location.replace(
        revoked ? "/admin/login" : "/admin/login?logout=local",
      );
    } catch {
      notify("Sign out failed. Check your connection and retry.");
      setLeaving(false);
    }
  }

  const [data, set] = useState(createPreview);
  const [mini, collapse] = useState(false),
    [drawer, open] = useState(false),
    [popup, show] = useState(""),
    [query, search] = useState(""),
    [notice, notify] = useState("");
  const urls = useRef(new Set<string>());
  const previousAssets = useRef(data.assets);
  useEffect(() => {
    for (const { url } of previousAssets.current) {
      if (
        urls.current.has(url) &&
        !data.assets.some((item) => item.url === url)
      ) {
        URL.revokeObjectURL(url);
        urls.current.delete(url);
      }
    }
    previousAssets.current = data.assets;
  }, [data.assets]);
  const path = useLocation({ select: (l) => l.pathname });
  const title = path.endsWith("/edit")
    ? "Edit Project"
    : path.endsWith("/new")
      ? "New Project"
      : (links.find((l) => l[2] === path.replace(/\/$/, ""))?.[1] ??
        "Dashboard");
  const fresh = data.messages.filter(unread);
  useEffect(() => {
    const stored = urls.current;
    try {
      collapse(localStorage.getItem("studio-mini") === "1");
    } catch {
      /* optional preference */
    }
    return () => stored.forEach((url) => URL.revokeObjectURL(url));
  }, []);
  useEffect(() => {
    open(false);
    show("");
    search("");
  }, [path]);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => notify(""), 3000);
    return () => clearTimeout(id);
  }, [notice]);
  function localURL(file: Blob) {
    const url = URL.createObjectURL(file);
    urls.current.add(url);
    return url;
  }
  function close() {
    search("");
    open(false);
    show("");
  }
  const rail = {
    close,
    profile: () => {
      open(false);
      show("Admin Profile");
    },
    exit: () => {
      open(false);
      show("Sign out");
    },
  };
  const match = (text: string) =>
    text.toLowerCase().includes(query.trim().toLowerCase());
  return (
    <Preview.Provider value={{ data, set, localURL, notify }}>
      <div className="studio min-h-dvh">
        <div
          className={
            "fixed inset-y-0 left-0 z-30 hidden lg:block " +
            (mini ? "w-[76px]" : "w-[256px]")
          }
        >
          <Rail {...rail} mini={mini} />
        </div>
        <div className={mini ? "lg:ml-[76px]" : "lg:ml-[256px]"}>
          <header className="bar">
            <div className="hidden lg:block">
              <button
                aria-label={mini ? "Expand sidebar" : "Collapse sidebar"}
                className="ico"
                onClick={() => {
                  collapse(!mini);
                  try {
                    localStorage.setItem("studio-mini", mini ? "0" : "1");
                  } catch {
                    /* optional */
                  }
                }}
              >
                <PanelLeft size={18} />
              </button>
            </div>
            <Dialog.Root open={drawer} onOpenChange={open}>
              <div className="lg:hidden">
                <Dialog.Trigger className="ico" aria-label="Open navigation">
                  <Menu size={19} />
                </Dialog.Trigger>
              </div>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="studio fixed inset-y-0 left-0 z-[51] w-[min(86vw,280px)]"
                >
                  <Dialog.Title className="sr-only">
                    Admin navigation
                  </Dialog.Title>
                  <Rail {...rail} />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <nav aria-label="Breadcrumb" className="min-w-0 truncate">
              <Link className="muted hidden md:inline" to="/admin">
                Studio /{" "}
              </Link>
              {path.includes("/projects/") && (
                <Link to="/admin/projects" className="muted hidden md:inline">
                  Projects /{" "}
                </Link>
              )}
              {title}
            </nav>
            <div className="ml-3 hidden xl:block">
              <Badge on>Studio</Badge>
            </div>
            <div className="ml-auto flex items-center gap-0.5 sm:gap-2">
              <button
                className="ico"
                aria-label="Search"
                onClick={() => show("Search")}
              >
                <Search size={18} />
              </button>
              <button
                className="ico relative"
                aria-label="Notifications"
                onClick={() => show("Notifications")}
              >
                <Bell size={18} />
                {fresh.length > 0 && (
                  <span className="absolute right-2 top-2 size-1.5 rounded-full bg-[var(--highlight)]" />
                )}
              </button>
              <ThemeToggle className="size-9 bg-transparent text-[var(--sub)]" />
              <div className="hidden sm:block">
                <a className="act" href="/" target="_blank" rel="noreferrer">
                  View Website <ArrowUpRight size={15} />
                </a>
              </div>
              <button
                className="avatar"
                aria-label="Profile"
                onClick={rail.profile}
              >
                MM
              </button>
            </div>
          </header>
          <main id="main-content" className="workarea stack">
            <div className="xl:hidden">
              <Badge on>Studio</Badge>
            </div>
            <Outlet />
            <small>
              Projects and categories are saved. Other dashboard sections use
              temporary sample data.
            </small>
          </main>
        </div>
        {notice && (
          <div
            role="status"
            className="panel fixed bottom-6 right-6 z-[85] max-w-[85vw]"
          >
            {notice}
          </div>
        )}
        {popup && (
          <Modal title={popup} close={close}>
            <div className="stack">
              {popup === "Admin Profile" && (
                <>
                  <strong>{data.fields["Admin display name"]}</strong>
                  <p>Administrator</p>
                  <Link to="/admin/settings" onClick={close} className="act">
                    Open settings
                  </Link>
                </>
              )}
              {popup === "Sign out" && (
                <>
                  <p>Sign out and discard temporary dashboard edits?</p>
                  <button
                    className="act primary"
                    disabled={leaving}
                    onClick={logout}
                  >
                    {leaving ? "Signing out?" : "Confirm sign out"}
                  </button>
                </>
              )}
              {popup === "Notifications" && (
                <>
                  <p>{fresh.length} unread sample inquiries</p>
                  {fresh.map((m) => (
                    <Link
                      key={m.id}
                      to="/admin/inquiries"
                      onClick={close}
                      className="navitem"
                    >
                      {m.name} · {m.projectType}
                    </Link>
                  ))}
                </>
              )}
              {popup === "Search" && (
                <>
                  <input
                    type="search"
                    placeholder="Search pages and projects"
                    aria-label="Search pages and projects"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                  <div>
                    {links
                      .filter((l) => match(l[1]))
                      .map((l) => (
                        <Link
                          key={l[2]}
                          to={l[2]}
                          className="navitem"
                          onClick={close}
                        >
                          {l[1]}
                        </Link>
                      ))}
                    <ProjectPicker
                      key={query}
                      search={query}
                      render={(p) => (
                        <Link
                          className="navitem"
                          to="/admin/projects/$projectId/edit"
                          params={{ projectId: p.id }}
                          onClick={close}
                        >
                          {p.title} / {p.brand}
                        </Link>
                      )}
                    />
                  </div>
                </>
              )}
            </div>
          </Modal>
        )}
      </div>
    </Preview.Provider>
  );
}

export function AdminAuthLayout() {
  const [busy, loading] = useState(false);
  const [error, message] = useState("");
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("logout") === "local")
      message(
        "Signed out on this device. Server session revocation could not be confirmed.",
      );
  }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    loading(true);
    message("");
    try {
      if (help) {
        const failure = await recoverPassword({
          data: {
            email: String(values.get("email")),
            password: String(values.get("password")),
            code: String(values.get("code")),
          },
        });
        if (!failure) setHelp(false);
        message(failure ?? "Password changed. Sign in with your new password.");
        loading(false);
        return;
      }
      const failure = await signIn({
        data: {
          email: String(values.get("email")),
          password: String(values.get("password")),
          remember: values.has("remember"),
        },
      });
      if (!failure) {
        window.location.replace("/admin");
        return;
      }
      message(failure);
    } catch {
      message("Sign-in is unavailable. Please try again.");
    }
    loading(false);
  }

  const [visible, toggle] = useState(false),
    [help, setHelp] = useState(false);
  return (
    <main
      className="studio grid min-h-dvh place-items-center p-5"
      id="main-content"
    >
      <div className="w-full max-w-[420px]">
        <Panel>
          <Brand />
          <h1>Studio Administration</h1>
          <p>
            {help
              ? "Use the recovery code sent from the Supabase Authentication dashboard. Ask the project owner to start recovery."
              : "Sign in with your authorized administrator account."}
          </p>
          <form
            key={String(help)}
            className="stack"
            method="post"
            onSubmit={submit}
          >
            <label className="field">
              Email address
              <input
                required
                name="email"
                type="email"
                maxLength={254}
                autoComplete="username"
              />
            </label>
            <label className="field">
              {help ? "New password" : "Password"}
              <span className="relative">
                <input
                  required
                  name="password"
                  type={visible ? "text" : "password"}
                  autoComplete={help ? "new-password" : "current-password"}
                />
                <button
                  type="button"
                  aria-label={visible ? "Hide password" : "Show password"}
                  onClick={() => toggle(!visible)}
                  className="ico absolute right-1 top-1"
                >
                  {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>
            {help && (
              <label className="field">
                Recovery code
                <input
                  name="code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  pattern="[0-9]{6,10}"
                />
              </label>
            )}
            <div className="spread">
              {!help && (
                <label className="row">
                  <input type="checkbox" name="remember" />
                  Remember me
                </label>
              )}
              <button
                type="button"
                className="green"
                disabled={busy}
                onClick={() => {
                  toggle(false);
                  message("");
                  setHelp(!help);
                }}
              >
                {help ? "Back to Sign In" : "Forgot Password?"}
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
            <button
              type="submit"
              className="act primary"
              disabled={busy}
              aria-busy={busy}
            >
              {busy
                ? help
                  ? "Updating..."
                  : "Signing in..."
                : help
                  ? "Update password"
                  : "Sign In"}
            </button>
          </form>
        </Panel>
      </div>
    </main>
  );
}
