import { usePageResult } from "@/lib/public/useWebsite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  useMatches,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import {
  ThemeProvider,
  themeInitScript,
} from "@/components/theme/ThemeProvider";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { PageTransition } from "@/components/motion/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Button,
  ButtonLink,
  ArrowDiagonal,
} from "@/components/ui/brand-button";

function NotFoundComponent() {
  return (
    <main
      id="main-content"
      className="accent-wash flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]"
    >
      <div className="site-container">
        <div className="max-w-2xl border-y border-border py-14 md:py-20">
          <p className="text-eyebrow">Error / 404</p>
          <h1 className="text-display mt-5 text-[clamp(3rem,9vw,7rem)]">
            Page not <span className="text-accent-text">found.</span>
          </h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-foreground-2">
            This frame doesn&apos;t exist or may have been moved. Head back home
            or browse the work archive.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink to="/work" size="lg">
              View My Work <ArrowDiagonal />
            </ButtonLink>
            <ButtonLink to="/" variant="outline" size="lg">
              Go Home
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]"
    >
      <div className="site-container">
        <div className="max-w-xl border-y border-border py-14 md:py-20">
          <p className="text-eyebrow">Unexpected error</p>
          <h1 className="text-display mt-5 text-[clamp(2.25rem,6vw,4.5rem)]">
            This page didn&apos;t load.
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-foreground-2">
            Something interrupted this view. Try loading it again or return to
            the homepage.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => {
                router.invalidate();
                reset();
              }}
            >
              Try Again <ArrowDiagonal />
            </Button>
            <ButtonLink to="/" variant="outline" size="lg">
              Go Home
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },

        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap",
        },
      ],
      scripts: [{ children: themeInitScript }],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const page = usePageResult();
  const loading = useRouterState({ select: (s) => s.isLoading });
  const router = useRouter();
  const admin = useMatches({
    select: (matches) => matches.some((m) => m.routeId === "/admin"),
  });
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider preferred={page?.site.theme} accent={page?.site.accent}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {admin ? (
          <Outlet />
        ) : (
          <>
            <ScrollProgress />
            <CustomCursor />
            <div aria-hidden className="grain-fixed" />
            <div className="flex min-h-screen flex-col">
              <Navbar />
              {loading && (
                <div
                  role="status"
                  className="fixed top-0 inset-x-0 h-0.5 bg-accent animate-pulse z-50"
                >
                  <span className="sr-only">Loading content</span>
                </div>
              )}
              <PageTransition>
                {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
                {page === null ? (
                  <main id="main-content" className="site-container py-40">
                    <h1 className="text-display text-5xl">
                      Content temporarily unavailable
                    </h1>
                    <p className="my-6">Please try loading this page again.</p>
                    <Button onClick={() => router.invalidate()}>
                      Try again
                    </Button>
                  </main>
                ) : (
                  <Outlet />
                )}
              </PageTransition>
              <Footer />
            </div>
          </>
        )}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
