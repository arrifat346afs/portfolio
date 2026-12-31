import {
  HeadContent,
  Scripts,
  createRootRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import SplashCursor from '@/components/SplashCursor';
import { LazyMotion, MotionConfig } from "motion/react";
import Footer from "../components/Footer";
import Header, { brandIcon } from "../components/Header";
import { Button } from "../components/ui/button";
import "../style.css";

const features = () => import("../components/animation").then((m) => m.default);
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "icon", href: brandIcon, type: "image/svg+xml", sizes: "any" },
      { rel: "apple-touch-icon", href: "/icon.png?v=2" },
    ],
  }),
  shellComponent: Shell,
  component: Layout,
  notFoundComponent: () => (
    <div className="wrap page">
      <small>404</small>
      <h1>Page not found</h1>
      <Button asChild variant="outline">
        <Link to="/">Back home</Link>
      </Button>
    </div>
  ),
});
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.classList.add('light')}catch{}",
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
function Layout() {
  const path = useLocation({ select: (l) => l.pathname });
  return (
    <LazyMotion features={features}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.22 }}>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main" key={path}>
          <SplashCursor
            colors={['#BDCEF0']}
            rainbow={false}
            size={1}
            force={1}
            swirl={3}
            trail={1}
            clickSplash={false}
            colorSpeed={1}
            intensity={1}
            momentum={1}
            shading={1}
            glow={0}
            quality="high"
            intro
            contained={false}
          />
          <Outlet />
        </main>
        <Footer />
        <Analytics />
      </MotionConfig>
    </LazyMotion>
  );
}
