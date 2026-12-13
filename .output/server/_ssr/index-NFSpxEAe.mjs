import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Terminal, D as Download, A as ArrowUpRight, M as MapPin, P as Phone, a as Mail, L as Linkedin, B as Briefcase, b as Layers, S as Server, C as Cloud, U as Users, c as CircleCheck, G as GraduationCap, d as Award, e as Clock, f as Car, F as FileText, E as EyeOff, g as Eye, h as CircleAlert, i as LoaderCircle, j as Send } from "../_libs/lucide-react.mjs";
const PDF_URL = `${"/praveenkumaryennam/"}praveenkumar.pdf`;
const DOWNLOAD_FILENAME = "Yennam_Praveenkumar_Resume.pdf";
const CONTACT_INFO = [{
  icon: MapPin,
  label: "Location",
  value: "Mumbai, IN 401101",
  href: void 0,
  external: false
}, {
  icon: Phone,
  label: "Phone",
  value: "+91 9664772348",
  href: "tel:+919664772348",
  external: false
}, {
  icon: Mail,
  label: "Email",
  value: "yennam111@outlook.com",
  href: "mailto:yennam111@outlook.com",
  external: false
}, {
  icon: Linkedin,
  label: "LinkedIn",
  value: "linkedin.com/in/psyennam",
  href: "https://www.linkedin.com/in/psyennam",
  external: true
}];
const NAV_LINKS = [{
  id: "profile",
  label: "Profile"
}, {
  id: "employment",
  label: "Experience"
}, {
  id: "skills",
  label: "Skills"
}, {
  id: "education",
  label: "Education"
}, {
  id: "training",
  label: "Training"
}, {
  id: "additional",
  label: "Details"
}, {
  id: "download",
  label: "Resume PDF"
}, {
  id: "contact",
  label: "Contact"
}];
const METRICS = [{
  val: "7+ Yrs",
  label: "Engineering & Architecture Experience"
}, {
  val: "Full-Stack",
  label: "Node.js · React.js · PHP · Laravel · Cloud"
}, {
  val: "SaaS & AI",
  label: "Enterprise CRM/ERP · AI/ML · Automation"
}, {
  val: "Available",
  label: "Open for Full-time · Part-time · Contract"
}];
const SKILL_GROUPS = [{
  title: "Architecture & Solution Design",
  icon: Layers,
  items: ["System architecture", "Software architecture", "Database design & optimization", "Application performance optimization"]
}, {
  title: "Backend Engineering",
  icon: Server,
  items: ["REST API development & integration", "AI/ML integration", "GraphQL API development", "Microservices architecture", "Event-driven architecture"]
}, {
  title: "Cloud & DevOps",
  icon: Cloud,
  items: ["Cloud deployment", "CI/CD pipelines", "Server configuration", "Production troubleshooting", "Containerization", "Kubernetes orchestration", "System reliability engineering", "Infrastructure as code"]
}, {
  title: "Leadership & Delivery",
  icon: Users,
  items: ["Stakeholder management", "Technical leadership", "Team collaboration", "Project management"]
}];
const EMPLOYMENT_HISTORY = [{
  role: "Technical Lead",
  company: "Independent Consultant",
  period: "04/2023 – Current",
  status: "Active / Lead Role",
  summary: "Delivering scalable web applications, SaaS platforms, third-party integrations, and optimized database architectures for client systems.",
  responsibilities: ["Drive 4 weekly production support tickets across client systems, resolving priority issues and reducing downtime.", "Design and develop scalable web applications and SaaS platforms using Node.js, PHP, Laravel, and React.js.", "Build REST APIs and third-party integrations that connect business systems and automate cross-platform workflows.", "Design and optimize MySQL and MongoDB databases to support reliable data storage, retrieval, and application performance."],
  tech: ["Node.js", "React.js", "PHP", "Laravel", "MySQL", "MongoDB", "REST APIs", "SaaS Architecture"]
}, {
  role: "Lead Software Engineer",
  company: "DifferenzSystem",
  period: "04/2021 – 04/2023",
  status: "2 Years",
  summary: "Led end-to-end engineering of 16+ full-stack applications across CRM, ERP, e-commerce, payment, and mobile platforms with Python-based AI/ML automation.",
  responsibilities: ["Developed 16+ full-stack applications in 2Years using PHP frameworks, Node.js, React.js, and Vue.js.", "Designed scalable backend services, REST APIs, and database architectures for CRM, ERP, e-commerce, payment, and mobile platforms.", "Integrated Python-based AI/ML automation to support smarter business workflows and application functionality.", "Guided development teams, enforced coding standards, and maintained MySQL, MSSQL, Oracle, and MongoDB environments."],
  tech: ["PHP Frameworks", "Node.js", "React.js", "Vue.js", "Python AI/ML", "MySQL & MSSQL", "Oracle & MongoDB", "Technical Leadership"]
}, {
  role: "Senior Full Stack Developer",
  company: "Reputable Technologies Pvt. Ltd.",
  period: "03/2019 – 04/2021",
  status: "2 yrs 2 mos",
  summary: "Built secure full-stack web and mobile solutions, REST and GraphQL services, and cloud CI/CD pipelines across AWS and Google Cloud Platform.",
  responsibilities: ["Improved 78% application response time quarterly through query tuning, code cleanup, and targeted troubleshooting.", "Delivered 7 web application features monthly across PHP, Node.js, and React.js projects.", "Built secure full-stack solutions using PHP frameworks, Node.js, React.js, and multiple databases for web and mobile products.", "Developed and maintained REST and GraphQL services to support application workflows and third-party integrations.", "Supported cloud deployment and CI/CD pipelines across AWS and Google Cloud Platform environments."],
  tech: ["PHP Frameworks", "Node.js", "React.js", "REST & GraphQL", "AWS & GCP", "CI/CD Pipelines", "Performance Optimization"]
}];
const EDUCATION_ITEMS = [{
  degree: "Master of computer",
  school: "North east christian university",
  period: "01/2016 – 01/2018",
  details: "Relevant Coursework: Software Development, Database Management, Business Communication, Project Management, and Professional Workplace Practices."
}, {
  degree: "Bachelor of computer",
  school: "North east christian university",
  period: "01/2013 – 01/2016",
  details: "Foundational computer science, algorithms, software engineering principles, and database design."
}];
const TRAINING_ITEMS = [{
  title: "Workplace Communication Programme",
  type: "Online",
  year: "2023"
}, {
  title: "Basic Project Support Course",
  type: "Online",
  year: "2022"
}, {
  title: "Data Handling and Confidentiality Awareness",
  type: "Internal",
  year: "2021"
}];
function SectionHeading({
  title,
  count
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b-2 border-border pb-3 mb-8 flex items-baseline justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs uppercase tracking-[0.24em] text-accent font-bold", children: title }),
    count && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
      "/",
      count
    ] })
  ] });
}
function Index() {
  const [isPreviewOpen, setIsPreviewOpen] = reactExports.useState(false);
  const [formStatus, setFormStatus] = reactExports.useState("idle");
  const [formFeedback, setFormFeedback] = reactExports.useState("");
  const [formData, setFormData] = reactExports.useState({
    name: "",
    email: "",
    message: ""
  });
  const directMailUrl = `mailto:yennam111@outlook.com?subject=${encodeURIComponent(formData.name ? `Portfolio Inquiry from ${formData.name}` : "Portfolio Inquiry — Yennam Praveenkumar")}&body=${encodeURIComponent(`From: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`)}`;
  async function handleSendMessage(e) {
    e.preventDefault();
    setFormStatus("submitting");
    setFormFeedback("");
    try {
      const response = await fetch("https://formsubmit.co/ajax/yennam111@outlook.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name} (${formData.email})`,
          _template: "box"
        })
      });
      const data = await response.json();
      if (response.ok) {
        setFormStatus("success");
        setFormFeedback("Message delivered directly to yennam111@outlook.com!");
        setFormData({
          name: "",
          email: "",
          message: ""
        });
      } else {
        setFormStatus("error");
        setFormFeedback(data.message || "Could not deliver via web. Click below to send via email client.");
      }
    } catch (err) {
      setFormStatus("error");
      setFormFeedback("Network issue. Click below to open your email client directly.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { suppressHydrationWarning: true, className: "min-h-screen text-foreground bg-transparent selection:bg-accent selection:text-accent-foreground font-mono relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none fixed inset-0 z-[-1] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-accent/12 blur-[140px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full bg-sky-500/8 blur-[130px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-40 right-1/4 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[150px]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/80", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#top", className: "flex items-center gap-2.5 text-sm font-bold tracking-wider hover:text-accent transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Terminal, { className: "h-4 w-4 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "YENNAM",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "." }),
          "PRAVEENKUMAR"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.16em] text-muted-foreground", children: NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `#${link.id}`, className: "hover:text-foreground transition-colors", children: link.label }, link.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { id: "top", className: "max-w-6xl mx-auto px-6 lg:px-8 py-12 md:py-16 space-y-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 bg-accent rounded-full animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Available for full-time, part-time, or contract roles" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, download: DOWNLOAD_FILENAME, className: "inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] hover:opacity-90 transition-all shadow-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
              " Download Resume"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 border border-border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] hover:border-accent hover:text-accent transition-colors", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3.5 w-3.5" }),
              " View Resume"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-foreground", children: "Yennam Praveenkumar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg sm:text-xl md:text-2xl font-medium text-accent tracking-wide", children: "Senior Full Stack Developer | SaaS Architecture | Technical Leadership" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border", children: CONTACT_INFO.map(({
          icon: Icon,
          label,
          value,
          href,
          external
        }) => {
          if (href) {
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href, target: external ? "_blank" : void 0, rel: external ? "noreferrer" : void 0, className: "bg-background p-4 flex items-center justify-between hover:bg-card transition-colors group", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-accent shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs sm:text-sm font-medium text-foreground truncate", children: value })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-accent transition-colors shrink-0 ml-2" })
            ] }, label);
          }
          return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background p-4 flex items-center justify-between group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs sm:text-sm font-medium text-foreground", children: value })
            ] })
          ] }) }, label);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border", children: METRICS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background p-5 flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-accent text-2xl sm:text-3xl font-bold mb-1 font-mono", children: m.val }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-muted-foreground leading-snug", children: m.label })
        ] }, m.label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "profile", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Profile", count: "01" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 sm:p-8 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base sm:text-lg leading-relaxed text-foreground/90 font-sans", children: "Senior Full Stack Developer building scalable web applications, SaaS platforms, CRM and ERP systems, mobile applications, and AI-powered solutions. Develops full-stack products with Node.js, React.js, TypeScript, PHP, Laravel, CodeIgniter, Flutter, MySQL, MongoDB, AWS, Google Cloud, Docker, and CI/CD." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base sm:text-lg leading-relaxed text-foreground/90 font-sans", children: "Contributes across healthcare technology, dental software, e-commerce, enterprise applications, workflow automation, and AI-powered document processing." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "employment", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Employment History", count: "02" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-px bg-border border border-border", children: EMPLOYMENT_HISTORY.map((job, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "bg-background p-6 sm:p-8 hover:bg-card/40 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4 pb-3 border-b border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl sm:text-2xl font-bold text-foreground", children: job.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-semibold text-accent mt-0.5 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: job.company })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs sm:text-sm text-muted-foreground font-mono", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: job.period }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-muted-foreground/80", children: [
                "(",
                job.status,
                ")"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm sm:text-base text-foreground/80 leading-relaxed font-sans mb-5 bg-card/60 p-4 border border-border/60", children: job.summary }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-3 font-semibold", children: "Key Contributions & Responsibilities:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 font-sans", children: job.responsibilities.map((bullet, bIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "text-sm sm:text-base text-foreground/85 leading-relaxed flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent mt-1 shrink-0 font-bold", children: "▸" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bullet })
            ] }, bIdx)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 pt-3 border-t border-border/40", children: job.tech.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t }, t)) })
        ] }, idx)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "skills", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Skills", count: "03" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-px bg-border border border-border", children: SKILL_GROUPS.map(({
          title,
          icon: GroupIcon,
          items
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background p-6 sm:p-8 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 pb-3 border-b border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GroupIcon, { className: "h-4 w-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold uppercase tracking-[0.14em] text-foreground", children: title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: items.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card/60 border border-border p-3 flex items-center gap-2.5 hover:border-accent transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: skill })
          ] }, skill)) })
        ] }, title)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "education", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Education", count: "04" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: EDUCATION_ITEMS.map((edu, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 sm:p-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-3 pb-3 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl sm:text-2xl font-bold text-foreground", children: edu.degree }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-semibold text-accent mt-1 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: edu.school })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs sm:text-sm text-accent font-semibold font-mono", children: edu.period })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm sm:text-base text-muted-foreground leading-relaxed font-sans", children: edu.details })
        ] }, idx)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "training", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Training", count: "05" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-px bg-border border border-border", children: TRAINING_ITEMS.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background p-6 space-y-3 hover:bg-card/50 transition-colors flex flex-col justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-card px-2 py-0.5 border border-border text-accent uppercase tracking-wider font-semibold", children: item.type }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: item.year })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-base font-bold text-foreground flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-4 w-4 text-accent mt-1 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.title })
          ] })
        ] }) }, idx)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "additional", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Additional Information", count: "06" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 sm:p-8 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base sm:text-lg text-foreground/90 leading-relaxed font-sans", children: "Available for full-time, part-time, or contract roles. Comfortable working both independently and as part of a team. Experienced using standard office software. Holds a valid driving licence." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-4 pt-4 border-t border-border text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Full-time / Part-time / Contract" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Independent & Team Player" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-4 w-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Office Software & Valid Driving Licence" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "download", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Resume Document (PDF)", count: "07" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 sm:p-10 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 text-xs uppercase tracking-wider text-accent font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "praveenkumar.pdf" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-foreground", children: "Download Yennam Praveenkumar Resume" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xl", children: "Download the official complete 2-page PDF resume with full employment history, SaaS & cloud architecture background, MCA/BCA degrees, and technical skills." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, download: DOWNLOAD_FILENAME, className: "inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:opacity-90 active:scale-95 transition-all shadow-md", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                " Download PDF"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 border border-border bg-background px-4 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" }),
                " Open In Tab"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setIsPreviewOpen(!isPreviewOpen), className: "inline-flex items-center gap-2 border border-border bg-background px-4 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors", children: isPreviewOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }),
                " Hide Preview"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }),
                " Live Preview"
              ] }) })
            ] })
          ] }),
          isPreviewOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-6 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Document viewer: praveenkumar.pdf (2 Pages)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, download: DOWNLOAD_FILENAME, className: "text-accent hover:underline flex items-center gap-1 font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                " Save File"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-[750px] border border-border bg-background rounded-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: PDF_URL, title: "Yennam Praveenkumar Resume PDF", className: "w-full h-full" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contact", className: "scroll-mt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { title: "Contact", count: "08" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-px bg-border border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background p-6 sm:p-8 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold mb-4", children: "Direct Contact Information" }),
            CONTACT_INFO.map(({
              icon: Icon,
              label,
              value,
              href,
              external
            }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border pb-3.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-accent shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase text-muted-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: value })
                ] })
              ] }),
              href && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href, target: external ? "_blank" : void 0, rel: external ? "noreferrer" : void 0, className: "text-xs uppercase tracking-wider text-accent hover:underline flex items-center gap-1", children: [
                "Connect ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3 w-3" })
              ] })
            ] }, label)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, download: DOWNLOAD_FILENAME, className: "inline-flex items-center gap-2 text-accent font-bold text-sm hover:underline", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
              " Download praveenkumar.pdf"
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSendMessage, className: "bg-background p-6 sm:p-8 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/send_direct_message" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent lowercase font-mono", children: "→ yennam111@outlook.com" })
            ] }),
            formStatus === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Message Delivered!" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/80 font-sans", children: "Your message has been sent directly to yennam111@outlook.com. Thank you for reaching out!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setFormStatus("idle"), className: "text-accent underline text-xs pt-1 font-mono", children: "Send another message" })
            ] }),
            formStatus === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs sm:text-sm space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 shrink-0 text-amber-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery Notice" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/80 font-sans text-xs", children: formFeedback }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: directMailUrl, className: "inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1.5 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all font-mono", children: [
                "Open Email Client ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3.5 w-3.5" })
              ] })
            ] }),
            formStatus !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "name", required: true, value: formData.name, onChange: (e) => setFormData({
                ...formData,
                name: e.target.value
              }), placeholder: "Your Name / Organization", className: "w-full bg-transparent border-b border-border focus:border-accent outline-none py-2.5 text-sm placeholder:text-muted-foreground transition-colors" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "email", required: true, type: "email", value: formData.email, onChange: (e) => setFormData({
                ...formData,
                email: e.target.value
              }), placeholder: "Your Email", className: "w-full bg-transparent border-b border-border focus:border-accent outline-none py-2.5 text-sm placeholder:text-muted-foreground transition-colors" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "message", required: true, rows: 3, value: formData.message, onChange: (e) => setFormData({
                ...formData,
                message: e.target.value
              }), placeholder: "Your Message (Project details, role scope, inquiry)", className: "w-full bg-transparent border-b border-border focus:border-accent outline-none py-2.5 text-sm resize-none placeholder:text-muted-foreground transition-colors" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: formStatus === "submitting", className: "w-full bg-accent text-accent-foreground py-3 text-xs font-bold uppercase tracking-[0.18em] hover:opacity-90 active:scale-[0.99] transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer", children: formStatus === "submitting" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sending Message..." })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Send Direct Message" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[11px] text-muted-foreground font-mono pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Prefer your email app?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: directMailUrl, className: "text-accent hover:underline flex items-center gap-1", children: [
                    "Open Email Client ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3 w-3" })
                  ] })
                ] })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "border-t border-border pt-8 pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Terminal, { className: "h-3.5 w-3.5 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Yennam Praveenkumar — Senior Full Stack Developer · SaaS Architecture" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: PDF_URL, download: DOWNLOAD_FILENAME, className: "hover:text-accent transition-colors flex items-center gap-1 font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
            " Download Resume PDF"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#top", className: "hover:text-accent transition-colors", children: "Back to Top ↑" })
        ] })
      ] })
    ] })
  ] });
}
export {
  Index as component
};
