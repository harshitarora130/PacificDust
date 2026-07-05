import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site-nav";
import { SiteFooter } from "../components/site-footer";
import { NotFound } from "../components/not-found";

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">Error</p>
        <h1 className="font-display mt-4 text-4xl">Something didn't load.</h1>
        <p className="mt-3 text-sm text-ink-muted">Refresh, or return to the studio.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-ink">Try again</button>
          <a href="/" className="btn-ghost">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Pacific Dust — Quiet Luxury, Architecturally Cut" },
      { name: "description", content: "Pacific Dust is a modern luxury clothing house crafting architecturally-considered wardrobes from natural fibers. Discover ready-to-wear, outerwear, and seasonal collections." },
      { name: "author", content: "Pacific Dust" },
      { property: "og:title", content: "Pacific Dust — Quiet Luxury, Architecturally Cut" },
      { property: "og:description", content: "Pacific Dust is a modern luxury clothing house crafting architecturally-considered wardrobes from natural fibers. Discover ready-to-wear, outerwear, and seasonal collections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Pacific Dust — Quiet Luxury, Architecturally Cut" },
      { name: "twitter:description", content: "Pacific Dust is a modern luxury clothing house crafting architecturally-considered wardrobes from natural fibers. Discover ready-to-wear, outerwear, and seasonal collections." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2b1c2c64-65e8-4910-8d0e-883b0399ce85/id-preview-deaba1bf--2cd711ab-9c1b-4557-a0e8-5ba3fab715bf.lovable.app-1783151533401.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2b1c2c64-65e8-4910-8d0e-883b0399ce85/id-preview-deaba1bf--2cd711ab-9c1b-4557-a0e8-5ba3fab715bf.lovable.app-1783151533401.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter+Tight:wght@300;400;500;600&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-ink">
        <SiteNav />
        <Outlet />
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
