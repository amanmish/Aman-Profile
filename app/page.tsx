"use client";
import { Github, Linkedin, Mail, Sparkles, Calendar, BookOpen } from "lucide-react";
import Link from "next/link";
import projects from "@/data/projects.json";
import profile from "@/data/profile.json";
import { Typewriter } from "react-simple-typewriter";
import Image from "next/image";

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="badge">{children}</span>;
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
      {subtitle && <p className="text-slate-600 dark:text-slate-300 mt-2">{subtitle}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* NAV */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="container flex items-center justify-between h-14">
          <Link href="#" className="font-semibold">Aman Mishra</Link>
          <nav className="flex items-center gap-2">
            <a href="#projects" className="btn">Projects</a>
            <a href="#mentorship" className="btn">Mentorship</a>
            <a href="#contact" className="btn">Contact</a>
            <Link href={profile.topmateUrl} className="btn btn-primary" target="_blank">Book 1:1</Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="container py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 badge">
              <Sparkles className="w-4 h-4" />
              <span>{profile.experienceYears}+ years experience</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
  Hi, I’m {profile.name}.<br />
  <span className="text-indigo-600 dark:text-indigo-400">
    <Typewriter
      words={["Senior Backend Engineer", "Mentor", "System Design Coach", "Java Specialist"]}
      loop={0} // 0 = infinite loop
      cursor
      cursorStyle="|"
      typeSpeed={80}
      deleteSpeed={50}
      delaySpeed={1500}
    />
  </span>
</h1>
            <p className="text-lg text-slate-700 dark:text-slate-300">
              {profile.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={profile.topmateUrl} className="btn btn-primary" target="_blank">
                <Calendar className="w-4 h-4" /> Book Mentorship
              </Link>
              <a href="#projects" className="btn">
                <BookOpen className="w-4 h-4" /> View Projects
              </a>
              <a className="btn" href="/resume.pdf" target="_blank" rel="noopener">Download Résumé</a>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Java","Spring Boot","SQL/PostgreSQL","Kafka","AWS","Distributed Systems"].map(tag => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <Image
                src="/avatar.jpg"       
                alt="Aman Mishra"
                width={400}
                height={300}
                className="rounded-xl object-cover w-full h-auto"
                priority
              />
            <div className="flex items-center gap-3 mt-4">
              <Link href={profile.linkedinUrl} className="btn" target="_blank"><Linkedin className="w-4 h-4" /> LinkedIn</Link>
              <Link href={profile.githubUrl} className="btn" target="_blank"><Github className="w-4 h-4" /> GitHub</Link>
              <a href={`mailto:${profile.email}`} className="btn"><Mail className="w-4 h-4" /> Email</a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="container py-12">
        <SectionHeader title="About" subtitle="A snapshot of what I do and how I can help." />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-6 md:col-span-2 leading-relaxed">
            Aman Mishra is a Senior Software Engineer specializing in backend systems, distributed
            processing, and cloud infrastructure. With 6 years of experience, he has designed and shipped
            services in Java/Spring Boot, built streaming pipelines with Kafka, optimized PostgreSQL/Aurora on AWS,
            and automated monitoring with Datadog. He enjoys mentoring engineers in system design, Java fundamentals,
            and SQL performance tuning.
          </div>
          <div className="card p-6">
            <h3 className="font-semibold mb-3">Core Skills</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {["Java","Spring Boot","REST APIs","SQL/PostgreSQL","MongoDB","Kafka","AWS (RDS/Aurora, SQS)","Kubernetes","Jenkins/Spinnaker","Terraform","OpenSearch","Datadog","Scala/Play","Ruby + Selenium + RSpec"].map(s => (
                <li key={s} className="badge">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="container py-12">
        <SectionHeader title="Experience" />
        <div className="grid gap-4">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Senior Software Engineer — Lookout, Inc.</h3>
              <span className="text-sm text-slate-500">Present</span>
            </div>
            <ul className="list-disc ml-5 mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <li>Build backend APIs with Java/Spring Boot; design Kafka pipelines.</li>
              <li>Optimize PostgreSQL/Aurora; automate monitoring with Datadog.</li>
              <li>Service-to-service auth, reliability improvements, and cost/perf analysis.</li>
            </ul>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Senior Software Engineer — Gainsight</h3>
              <span className="text-sm text-slate-500">Previously</span>
            </div>
            <ul className="list-disc ml-5 mt-3 space-y-1 text-slate-700 dark:text-slate-300">
              <li>Led the Recycle Bin initiative to safely recover entities.</li>
              <li>Cross-functional coordination to reduce support burden and improve reliability.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="container py-12">
        <SectionHeader title="Projects" subtitle="Selected projects with outcomes and stacks." />
        <div className="grid md:grid-cols-2 gap-6">
          {(projects as any[]).map((p) => (
            <article key={p.slug} className="card p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-slate-700 dark:text-slate-300 mt-2">{p.summary}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {p.stack.map((s: string) => <Pill key={s}>{s}</Pill>)}
              </div>
              <div className="mt-4 text-sm">
                <p><strong>Challenges:</strong> {p.challenges}</p>
                <p className="mt-1"><strong>Solution:</strong> {p.solution}</p>
                <p className="mt-1"><strong>Outcome:</strong> {p.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="container py-12">
        <SectionHeader title="Achievements" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Drove Recycle Bin feature reducing customer support load.",
            "Planned & executed Kafka migration with safe cutover & rollback.",
            "Automated Datadog/PostgreSQL monitoring via code.",
            "Performed RDS/Aurora right-sizing with clear runbooks.",
            "Mentored engineers in system design, Java & SQL."
          ].map((a, i) => (
            <div key={i} className="card p-6">{a}</div>
          ))}
        </div>
      </section>

      {/* MENTORSHIP */}
      <section id="mentorship" className="container py-12">
        <SectionHeader title="Mentorship (Topmate)" subtitle="1:1 sessions: System Design, Java, SQL, Career Guidance" />
        <div className="card p-6 flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <div className="flex-1">
            <p className="text-slate-700 dark:text-slate-300">
              I help students and professionals master backend engineering—system design, Java fundamentals,
              and SQL performance tuning. We’ll work through real scenarios, code reviews, and interview-style
              problem solving.
            </p>
            <p className="mt-3 text-slate-500">Book a slot on Topmate and bring your questions and goals.</p>
          </div>
          <Link href={profile.topmateUrl} target="_blank" className="btn btn-primary shrink-0">Book 1:1</Link>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-12">
        <SectionHeader title="Contact" />
        <div className="card p-6">
          <p className="mb-4">Email me at <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a> or reach out on LinkedIn.</p>
          <div className="flex gap-3">
            <Link href={profile.linkedinUrl} className="btn"><Linkedin className="w-4 h-4" /> LinkedIn</Link>
            <Link href={profile.githubUrl} className="btn"><Github className="w-4 h-4" /> GitHub</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/60 dark:border-slate-800/60 py-8 mt-8">
        <div className="container text-sm text-slate-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} Aman Mishra. All rights reserved.</span>
          <a href="#top" className="underline">Back to top</a>
        </div>
      </footer>
    </main>
  );
}
