import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: any; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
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
      { title: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect" },
      {
        name: "description",
        content:
          "Senior Full Stack Developer with 7+ years of experience building scalable web applications, SaaS platforms, CRM/ERP systems, mobile applications, and AI-powered solutions.",
      },
      {
        name: "keywords",
        content:
          "Yennam Praveenkumar, Full Stack Developer, SaaS Architecture, Technical Leadership, Node.js, React.js, TypeScript, PHP, Laravel, AWS, Google Cloud, AI Automation, Mumbai Developer",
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
        content:
          "Senior Full Stack Developer with 7+ years of experience in SaaS Architecture, Node.js, React.js, PHP, Cloud Infrastructure, and Technical Leadership.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect" },
      {
        name: "twitter:description",
        content:
          "Explore the portfolio, production track record, and technical resume of Yennam Praveenkumar.",
      },
    ],
    links: [
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}favicon.svg` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Archivo+Black&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Yennam Praveenkumar",
          jobTitle: "Senior Full Stack Developer & SaaS Architect",
          description:
            "Senior Full Stack Developer with 7+ years of experience building scalable web applications, SaaS platforms, and AI-powered solutions.",
          email: "mailto:yennam111@outlook.com",
          telephone: "+919664772348",
          sameAs: ["https://www.linkedin.com/in/psyennam"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "401101",
            addressCountry: "IN",
          },
          alumniOf: {
            "@type": "EducationalOrganization",
            name: "North east christian university",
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
            "Technical Leadership",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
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
      <Outlet />
    </QueryClientProvider>
  );
}
