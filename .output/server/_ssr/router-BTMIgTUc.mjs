import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { c as createRouter, a as createRootRouteWithContext, b as createFileRoute, l as lazyRouteComponent, H as HeadContent, S as Scripts, O as Outlet, u as useRouter, L as Link } from "../_libs/tanstack__react-router.mjs";
import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
const appCss = "/praveenkumaryennam/assets/styles-8gbZeOAe.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$1 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect" },
      {
        name: "description",
        content: "Senior Full Stack Developer with 7+ years of experience building scalable web applications, SaaS platforms, CRM/ERP systems, mobile applications, and AI-powered solutions."
      },
      {
        name: "keywords",
        content: "Yennam Praveenkumar, Full Stack Developer, SaaS Architecture, Technical Leadership, Node.js, React.js, TypeScript, PHP, Laravel, AWS, Google Cloud, AI Automation, Mumbai Developer"
      },
      { name: "author", content: "Yennam Praveenkumar" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "theme-color", content: "#0f1117" },
      { name: "application-name", content: "Yennam Praveenkumar Portfolio" },
      { name: "apple-mobile-web-app-title", content: "Praveenkumar Resume" },
      { property: "og:site_name", content: "Yennam Praveenkumar Portfolio & Resume" },
      { property: "og:title", content: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect" },
      {
        property: "og:description",
        content: "Senior Full Stack Developer with 7+ years of experience in SaaS Architecture, Node.js, React.js, PHP, Cloud Infrastructure, and Technical Leadership."
      },
      { property: "og:type", content: "profile" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect" },
      {
        name: "twitter:description",
        content: "Explore the portfolio, production track record, and technical resume of Yennam Praveenkumar."
      }
    ],
    links: [
      { rel: "icon", href: `${"/praveenkumaryennam/"}favicon.svg`, type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: `${"/praveenkumaryennam/"}favicon.svg` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Archivo+Black&display=swap"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Yennam Praveenkumar",
          jobTitle: "Senior Full Stack Developer & SaaS Architect",
          description: "Senior Full Stack Developer with 7+ years of experience building scalable web applications, SaaS platforms, and AI-powered solutions.",
          email: "mailto:yennam111@outlook.com",
          telephone: "+919664772348",
          sameAs: ["https://www.linkedin.com/in/psyennam"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "401101",
            addressCountry: "IN"
          },
          alumniOf: {
            "@type": "EducationalOrganization",
            name: "North east christian university"
          },
          knowsAbout: [
            "System Architecture",
            "Software Architecture",
            "Database Design & Optimization",
            "REST & GraphQL API Development",
            "Microservices & Event-Driven Architecture",
            "AI/ML Integration",
            "Cloud Deployment & Kubernetes",
            "CI/CD Pipelines & Infrastructure as Code",
            "Node.js",
            "React.js",
            "TypeScript",
            "PHP",
            "Laravel",
            "Technical Leadership"
          ]
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { suppressHydrationWarning: true, children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$1.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter = () => import("./index-NFSpxEAe.mjs");
const Route = createFileRoute()({
  head: () => ({
    meta: [{
      title: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect"
    }, {
      name: "description",
      content: "Senior Full Stack Developer with 7+ years of experience building scalable web applications, SaaS platforms, CRM/ERP systems, mobile applications, and AI-powered solutions."
    }, {
      property: "og:title",
      content: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect"
    }, {
      property: "og:description",
      content: "Explore the portfolio, production track record, and technical resume of Yennam Praveenkumar."
    }, {
      property: "og:type",
      content: "profile"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$1
});
const rootRouteChildren = {
  IndexRoute
};
const routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    basepath: "/praveenkumaryennam/",
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
