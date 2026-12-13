import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Download,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Terminal,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
  FileText,
  Clock,
  Car,
  Eye,
  EyeOff,
  Send,
  Loader2,
  AlertCircle,
  Layers,
  Server,
  Cloud,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect",
      },
      {
        name: "description",
        content:
          "Senior Full Stack Developer with 7+ years of experience building scalable web applications, SaaS platforms, CRM/ERP systems, mobile applications, and AI-powered solutions.",
      },
      {
        property: "og:title",
        content: "Yennam Praveenkumar — Senior Full Stack Developer & SaaS Architect",
      },
      {
        property: "og:description",
        content:
          "Explore the portfolio, production track record, and technical resume of Yennam Praveenkumar.",
      },
      { property: "og:type", content: "profile" },
    ],
  }),
  component: Index,
});

const PDF_URL = `${import.meta.env.BASE_URL}praveenkumar.pdf`;
const DOWNLOAD_FILENAME = "Yennam_Praveenkumar_Resume.pdf";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Location",
    value: "Mumbai, IN 401101",
    href: undefined,
    external: false,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9664772348",
    href: "tel:+919664772348",
    external: false,
  },
  {
    icon: Mail,
    label: "Email",
    value: "yennam111@outlook.com",
    href: "mailto:yennam111@outlook.com",
    external: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/psyennam",
    href: "https://www.linkedin.com/in/psyennam",
    external: true,
  },
];

const NAV_LINKS = [
  { id: "profile", label: "Profile" },
  { id: "employment", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "training", label: "Training" },
  { id: "additional", label: "Details" },
  { id: "download", label: "Resume PDF" },
  { id: "contact", label: "Contact" },
];

const METRICS = [
  { val: "7+ Yrs", label: "Engineering & Architecture Experience" },
  { val: "Full-Stack", label: "Node.js · React.js · PHP · Laravel · Cloud" },
  { val: "SaaS & AI", label: "Enterprise CRM/ERP · AI/ML · Automation" },
  { val: "Available", label: "Open for Full-time · Part-time · Contract" },
];

const SKILL_GROUPS = [
  {
    title: "Architecture & Solution Design",
    icon: Layers,
    items: [
      "System architecture",
      "Software architecture",
      "Database design & optimization",
      "Application performance optimization",
    ],
  },
  {
    title: "Backend Engineering",
    icon: Server,
    items: [
      "REST API development & integration",
      "AI/ML integration",
      "GraphQL API development",
      "Microservices architecture",
      "Event-driven architecture",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: [
      "Cloud deployment",
      "CI/CD pipelines",
      "Server configuration",
      "Production troubleshooting",
      "Containerization",
      "Kubernetes orchestration",
      "System reliability engineering",
      "Infrastructure as code",
    ],
  },
  {
    title: "Leadership & Delivery",
    icon: Users,
    items: [
      "Stakeholder management",
      "Technical leadership",
      "Team collaboration",
      "Project management",
    ],
  },
];

const EMPLOYMENT_HISTORY = [
  {
    role: "Technical Lead",
    company: "Independent Consultant",
    period: "04/2023 – Current",
    status: "Active / Lead Role",
    summary:
      "Delivering scalable web applications, SaaS platforms, third-party integrations, and optimized database architectures for client systems.",
    responsibilities: [
      "Drive 4 weekly production support tickets across client systems, resolving priority issues and reducing downtime.",
      "Design and develop scalable web applications and SaaS platforms using Node.js, PHP, Laravel, and React.js.",
      "Build REST APIs and third-party integrations that connect business systems and automate cross-platform workflows.",
      "Design and optimize MySQL and MongoDB databases to support reliable data storage, retrieval, and application performance.",
    ],
    tech: [
      "Node.js",
      "React.js",
      "PHP",
      "Laravel",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "SaaS Architecture",
    ],
  },
  {
    role: "Lead Software Engineer",
    company: "DifferenzSystem",
    period: "04/2021 – 04/2023",
    status: "2 Years",
    summary:
      "Led end-to-end engineering of 16+ full-stack applications across CRM, ERP, e-commerce, payment, and mobile platforms with Python-based AI/ML automation.",
    responsibilities: [
      "Developed 16+ full-stack applications in 2Years using PHP frameworks, Node.js, React.js, and Vue.js.",
      "Designed scalable backend services, REST APIs, and database architectures for CRM, ERP, e-commerce, payment, and mobile platforms.",
      "Integrated Python-based AI/ML automation to support smarter business workflows and application functionality.",
      "Guided development teams, enforced coding standards, and maintained MySQL, MSSQL, Oracle, and MongoDB environments.",
    ],
    tech: [
      "PHP Frameworks",
      "Node.js",
      "React.js",
      "Vue.js",
      "Python AI/ML",
      "MySQL & MSSQL",
      "Oracle & MongoDB",
      "Technical Leadership",
    ],
  },
  {
    role: "Senior Full Stack Developer",
    company: "Reputable Technologies Pvt. Ltd.",
    period: "03/2019 – 04/2021",
    status: "2 yrs 2 mos",
    summary:
      "Built secure full-stack web and mobile solutions, REST and GraphQL services, and cloud CI/CD pipelines across AWS and Google Cloud Platform.",
    responsibilities: [
      "Improved 78% application response time quarterly through query tuning, code cleanup, and targeted troubleshooting.",
      "Delivered 7 web application features monthly across PHP, Node.js, and React.js projects.",
      "Built secure full-stack solutions using PHP frameworks, Node.js, React.js, and multiple databases for web and mobile products.",
      "Developed and maintained REST and GraphQL services to support application workflows and third-party integrations.",
      "Supported cloud deployment and CI/CD pipelines across AWS and Google Cloud Platform environments.",
    ],
    tech: [
      "PHP Frameworks",
      "Node.js",
      "React.js",
      "REST & GraphQL",
      "AWS & GCP",
      "CI/CD Pipelines",
      "Performance Optimization",
    ],
  },
];

const EDUCATION_ITEMS = [
  {
    degree: "Master of computer",
    school: "North east christian university",
    period: "01/2016 – 01/2018",
    details:
      "Relevant Coursework: Software Development, Database Management, Business Communication, Project Management, and Professional Workplace Practices.",
  },
  {
    degree: "Bachelor of computer",
    school: "North east christian university",
    period: "01/2013 – 01/2016",
    details:
      "Foundational computer science, algorithms, software engineering principles, and database design.",
  },
];

const TRAINING_ITEMS = [
  {
    title: "Workplace Communication Programme",
    type: "Online",
    year: "2023",
  },
  {
    title: "Basic Project Support Course",
    type: "Online",
    year: "2022",
  },
  {
    title: "Data Handling and Confidentiality Awareness",
    type: "Internal",
    year: "2021",
  },
];

function SectionHeading({ title, count }: { title: string; count?: string }) {
  return (
    <div className="border-b-2 border-border pb-3 mb-8 flex items-baseline justify-between">
      <h2 className="text-xs uppercase tracking-[0.24em] text-accent font-bold">
        {title}
      </h2>
      {count && <span className="text-xs text-muted-foreground font-mono">/{count}</span>}
    </div>
  );
}

function Index() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formFeedback, setFormFeedback] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const directMailUrl = `mailto:yennam111@outlook.com?subject=${encodeURIComponent(
    formData.name ? `Portfolio Inquiry from ${formData.name}` : "Portfolio Inquiry — Yennam Praveenkumar"
  )}&body=${encodeURIComponent(
    `From: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  async function handleSendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormStatus("submitting");
    setFormFeedback("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/yennam111@outlook.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name} (${formData.email})`,
          _template: "box",
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setFormStatus("success");
        setFormFeedback("Message delivered directly to yennam111@outlook.com!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormStatus("error");
        setFormFeedback(data.message || "Could not deliver via web. Click below to send via email client.");
      }
    } catch (err: any) {
      setFormStatus("error");
      setFormFeedback("Network issue. Click below to open your email client directly.");
    }
  }

  return (
    <div
      suppressHydrationWarning
      className="min-h-screen text-foreground bg-transparent selection:bg-accent selection:text-accent-foreground font-mono relative overflow-hidden"
    >
      {/* Decorative ambient glow orbs behind the grid */}
      <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-accent/12 blur-[140px]" />
        <div className="absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full bg-sky-500/8 blur-[130px]" />
        <div className="absolute -bottom-40 right-1/4 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[150px]" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-bold tracking-wider hover:text-accent transition-colors"
          >
            <Terminal className="h-4 w-4 text-accent" />
            <span>
              YENNAM<span className="text-accent">.</span>PRAVEENKUMAR
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-6 lg:px-8 py-12 md:py-16 space-y-20">
        {/* Hero Section */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-2 w-2 bg-accent rounded-full animate-pulse" />
              <span>Available for full-time, part-time, or contract roles</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PDF_URL}
                download={DOWNLOAD_FILENAME}
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] hover:opacity-90 transition-all shadow-sm"
              >
                <Download className="h-3.5 w-3.5" /> Download Resume
              </a>
              <a
                href={PDF_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] hover:border-accent hover:text-accent transition-colors"
              >
                <ArrowUpRight className="h-3.5 w-3.5" /> View Resume
              </a>
            </div>
          </div>

          {/* Name & Headline */}
          <div className="space-y-3">
            <h1 className="text-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-foreground">
              Yennam Praveenkumar
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-accent tracking-wide">
              Senior Full Stack Developer | SaaS Architecture | Technical Leadership
            </p>
          </div>

          {/* Contact Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href, external }) => {
              if (href) {
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="bg-background p-4 flex items-center justify-between hover:bg-card transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="h-4 w-4 text-accent shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {label}
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-foreground truncate">
                          {value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-accent transition-colors shrink-0 ml-2" />
                  </a>
                );
              }
              return (
                <div
                  key={label}
                  className="bg-background p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-accent shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {label}
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-foreground">{value}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-background p-5 flex flex-col justify-between">
                <div className="text-accent text-2xl sm:text-3xl font-bold mb-1 font-mono">
                  {m.val}
                </div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROFILE */}
        <section id="profile" className="scroll-mt-24">
          <SectionHeading title="Profile" count="01" />
          <div className="bg-card border border-border p-6 sm:p-8 space-y-4">
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90 font-sans">
              Senior Full Stack Developer building scalable web applications, SaaS platforms, CRM
              and ERP systems, mobile applications, and AI-powered solutions. Develops full-stack
              products with Node.js, React.js, TypeScript, PHP, Laravel, CodeIgniter, Flutter,
              MySQL, MongoDB, AWS, Google Cloud, Docker, and CI/CD.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90 font-sans">
              Contributes across healthcare technology, dental software, e-commerce, enterprise
              applications, workflow automation, and AI-powered document processing.
            </p>
          </div>
        </section>

        {/* EMPLOYMENT HISTORY */}
        <section id="employment" className="scroll-mt-24">
          <SectionHeading title="Employment History" count="02" />
          <div className="space-y-px bg-border border border-border">
            {EMPLOYMENT_HISTORY.map((job, idx) => (
              <article
                key={idx}
                className="bg-background p-6 sm:p-8 hover:bg-card/40 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4 pb-3 border-b border-border/60">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">{job.role}</h3>
                    <div className="text-sm font-semibold text-accent mt-0.5 flex items-center gap-2">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{job.company}</span>
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-mono">
                    <span className="text-accent font-semibold">{job.period}</span>
                    <span className="ml-2 text-muted-foreground/80">({job.status})</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed font-sans mb-5 bg-card/60 p-4 border border-border/60">
                  {job.summary}
                </p>

                <div className="mb-6">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3 font-semibold">
                    Key Contributions &amp; Responsibilities:
                  </div>
                  <ul className="space-y-2.5 font-sans">
                    {job.responsibilities.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-sm sm:text-base text-foreground/85 leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-accent mt-1 shrink-0 font-bold">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {job.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24">
          <SectionHeading title="Skills" count="03" />
          <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
            {SKILL_GROUPS.map(({ title, icon: GroupIcon, items }) => (
              <div key={title} className="bg-background p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
                  <GroupIcon className="h-4 w-4 text-accent shrink-0" />
                  <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                    {title}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {items.map((skill) => (
                    <div
                      key={skill}
                      className="bg-card/60 border border-border p-3 flex items-center gap-2.5 hover:border-accent transition-colors"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                      <span className="text-xs font-medium text-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="scroll-mt-24">
          <SectionHeading title="Education" count="04" />
          <div className="space-y-4">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <div key={idx} className="bg-card border border-border p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-3 pb-3 border-b border-border">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">{edu.degree}</h3>
                    <div className="text-sm font-semibold text-accent mt-1 flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      <span>{edu.school}</span>
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm text-accent font-semibold font-mono">
                    {edu.period}
                  </div>
                </div>
                <div className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
                  {edu.details}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRAINING */}
        <section id="training" className="scroll-mt-24">
          <SectionHeading title="Training" count="05" />
          <div className="grid sm:grid-cols-3 gap-px bg-border border border-border">
            {TRAINING_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="bg-background p-6 space-y-3 hover:bg-card/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span className="bg-card px-2 py-0.5 border border-border text-accent uppercase tracking-wider font-semibold">
                      {item.type}
                    </span>
                    <span className="font-semibold text-accent">{item.year}</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground flex items-start gap-2">
                    <Award className="h-4 w-4 text-accent mt-1 shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADDITIONAL INFORMATION */}
        <section id="additional" className="scroll-mt-24">
          <SectionHeading title="Additional Information" count="06" />
          <div className="bg-card border border-border p-6 sm:p-8 space-y-6">
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed font-sans">
              Available for full-time, part-time, or contract roles. Comfortable working both
              independently and as part of a team. Experienced using standard office software. Holds
              a valid driving licence.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border text-xs">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Clock className="h-4 w-4 text-accent shrink-0" />
                <span>Full-time / Part-time / Contract</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                <span>Independent &amp; Team Player</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Car className="h-4 w-4 text-accent shrink-0" />
                <span>Office Software &amp; Valid Driving Licence</span>
              </div>
            </div>
          </div>
        </section>

        {/* DEDICATED PDF DOWNLOAD & PREVIEW */}
        <section id="download" className="scroll-mt-24">
          <SectionHeading title="Resume Document (PDF)" count="07" />
          <div className="bg-card border border-border p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-accent font-bold">
                  <FileText className="h-4 w-4" />
                  <span>praveenkumar.pdf</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Download Yennam Praveenkumar Resume
                </h3>
                <p className="text-sm text-muted-foreground max-w-xl">
                  Download the official complete 2-page PDF resume with full employment history, SaaS &amp;
                  cloud architecture background, MCA/BCA degrees, and technical skills.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PDF_URL}
                  download={DOWNLOAD_FILENAME}
                  className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:opacity-90 active:scale-95 transition-all shadow-md"
                >
                  <Download className="h-4 w-4" /> Download PDF
                </a>
                <a
                  href={PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border bg-background px-4 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors"
                >
                  <ArrowUpRight className="h-4 w-4" /> Open In Tab
                </a>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                  className="inline-flex items-center gap-2 border border-border bg-background px-4 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors"
                >
                  {isPreviewOpen ? (
                    <>
                      <EyeOff className="h-4 w-4" /> Hide Preview
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" /> Live Preview
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Embedded Live PDF Viewer */}
            {isPreviewOpen && (
              <div className="pt-6 border-t border-border">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>Document viewer: praveenkumar.pdf (2 Pages)</span>
                  <a
                    href={PDF_URL}
                    download={DOWNLOAD_FILENAME}
                    className="text-accent hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" /> Save File
                  </a>
                </div>
                <div className="w-full h-[750px] border border-border bg-background rounded-sm overflow-hidden">
                  <iframe
                    src={PDF_URL}
                    title="Yennam Praveenkumar Resume PDF"
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24">
          <SectionHeading title="Contact" count="08" />
          <div className="grid lg:grid-cols-2 gap-px bg-border border border-border">
            <div className="bg-background p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-bold mb-4">Direct Contact Information</h3>
              {CONTACT_INFO.map(({ icon: Icon, label, value, href, external }) => (
                <div
                  key={label}
                  className="flex items-center justify-between border-b border-border pb-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-accent shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase text-muted-foreground">{label}</div>
                      <div className="text-sm font-medium">{value}</div>
                    </div>
                  </div>
                  {href && (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="text-xs uppercase tracking-wider text-accent hover:underline flex items-center gap-1"
                    >
                      Connect <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}

              <div className="pt-4">
                <a
                  href={PDF_URL}
                  download={DOWNLOAD_FILENAME}
                  className="inline-flex items-center gap-2 text-accent font-bold text-sm hover:underline"
                >
                  <Download className="h-4 w-4" /> Download praveenkumar.pdf
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSendMessage}
              className="bg-background p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
                <span>/send_direct_message</span>
                <span className="text-accent lowercase font-mono">→ yennam111@outlook.com</span>
              </div>

              {formStatus === "success" && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Message Delivered!</span>
                  </div>
                  <p className="text-foreground/80 font-sans">
                    Your message has been sent directly to yennam111@outlook.com. Thank you for reaching out!
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus("idle")}
                    className="text-accent underline text-xs pt-1 font-mono"
                  >
                    Send another message
                  </button>
                </div>
              )}

              {formStatus === "error" && (
                <div className="p-4 bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs sm:text-sm space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Delivery Notice</span>
                  </div>
                  <p className="text-foreground/80 font-sans text-xs">
                    {formFeedback}
                  </p>
                  <a
                    href={directMailUrl}
                    className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1.5 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all font-mono"
                  >
                    Open Email Client <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {formStatus !== "success" && (
                <>
                  <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name / Organization"
                    className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-2.5 text-sm placeholder:text-muted-foreground transition-colors"
                  />
                  <input
                    name="email"
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Your Email"
                    className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-2.5 text-sm placeholder:text-muted-foreground transition-colors"
                  />
                  <textarea
                    name="message"
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your Message (Project details, role scope, inquiry)"
                    className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-2.5 text-sm resize-none placeholder:text-muted-foreground transition-colors"
                  />

                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full bg-accent text-accent-foreground py-3 text-xs font-bold uppercase tracking-[0.18em] hover:opacity-90 active:scale-[0.99] transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Direct Message</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground font-mono pt-1">
                      <span>Prefer your email app?</span>
                      <a
                        href={directMailUrl}
                        className="text-accent hover:underline flex items-center gap-1"
                      >
                        Open Email Client <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border pt-8 pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-accent" />
            <span>
              Yennam Praveenkumar — Senior Full Stack Developer · SaaS Architecture
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PDF_URL}
              download={DOWNLOAD_FILENAME}
              className="hover:text-accent transition-colors flex items-center gap-1 font-semibold"
            >
              <Download className="h-3 w-3" /> Download Resume PDF
            </a>
            <span>·</span>
            <a href="#top" className="hover:text-accent transition-colors">
              Back to Top ↑
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
