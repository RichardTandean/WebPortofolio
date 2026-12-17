/* Images are pre-sized WebP files, so a plain <img> avoids shipping the
   next/image client runtime on a page that needs almost no JavaScript. */
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import {
  about,
  experience,
  heroLinks,
  lastUpdated,
  links,
  profile,
  projects,
  studio,
  type Project,
} from "@/content/site";
import { CenterOnOpen } from "./center-on-open";
import { StructuredData } from "./structured-data";

/** The site also answers on its vercel.app address; this names the main one. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function Header() {
  return (
    <header className="bg-secondary md:sticky md:top-0 md:z-10">
      <div className="shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5">
        <a href="#top" className="py-1 font-medium">
          {profile.name}
        </a>
        <nav aria-label="Sections" className="-mx-2 flex">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="px-2 py-1 text-primary/75 transition-colors hover:text-primary sm:px-3.5"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="shell grid gap-x-8 gap-y-12 pt-12 md:grid-cols-12 md:items-end md:pt-16"
    >
      <div className="md:col-span-8">
        <h1 className="text-hero">{profile.headline}</h1>
        <p className="mt-8 max-w-[34rem]">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <div className="flex items-center gap-x-7">
            <a
              href={`mailto:${profile.email}`}
              className="button bg-primary px-6 py-3 font-medium text-secondary"
            >
              Email me
            </a>
            <a href={profile.cv} download className="link py-2 font-medium">
              Download CV
            </a>
          </div>
          <div className="flex items-center gap-x-7">
            {heroLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link py-2 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <img
        src="/images/portrait.webp"
        width={490}
        height={666}
        alt="Richard Tandean, arms crossed, in a navy blazer"
        fetchPriority="high"
        className="w-full max-w-[12rem] border-b-[1.5px] border-primary md:col-span-4 md:col-start-9 md:max-w-none"
      />
    </section>
  );
}

function ProjectRow({ project, open }: { project: Project; open: boolean }) {
  return (
    // The shared name lets the browser keep only one project open at a time.
    <details name="work" className="project" open={open}>
      <summary className="grid grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-2 py-6 md:grid-cols-12 md:py-8">
        <h3 className="text-title md:col-span-4">{project.title}</h3>
        <div className="col-start-1 row-start-2 max-w-[34rem] md:col-span-7 md:col-start-5 md:row-start-1">
          <p>{project.result}</p>
          <p className="mt-1 text-primary/75">{project.role}</p>
        </div>
        <span className="toggle col-start-2 row-start-1 self-center justify-self-end md:col-start-12" />
      </summary>
      <div className="grid gap-x-8 pb-14 pt-2 md:grid-cols-12 md:pb-20">
        <div className="max-w-[34rem] md:col-span-7 md:col-start-5">
          <div className="space-y-4">
            <p>{project.description}</p>
            <p>{project.challenge}</p>
          </div>
          {project.facts.length > 0 && (
            <ul className="mt-6 space-y-1 font-medium">
              {project.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          )}
          <p className="mt-6 text-primary/75">Built with {project.stack}</p>
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-6 inline-block py-1 font-medium"
            >
              {project.link.label}
            </a>
          )}
        </div>
        {project.images && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:col-span-8 md:col-start-5 md:gap-8">
            {project.images.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={800}
                height={450}
                loading="lazy"
                className="w-full"
              />
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

function Work() {
  return (
    <section id="work" className="shell pt-section">
      <h2 className="mb-8 text-title md:mb-12">Selected work</h2>
      <CenterOnOpen>
        {projects.map((project, index) => (
          <ProjectRow key={project.title} project={project} open={index === 0} />
        ))}
      </CenterOnOpen>
    </section>
  );
}

function Studio() {
  return (
    <section className="mt-section bg-primary text-secondary">
      <div className="shell grid gap-x-8 md:grid-cols-12">
        {/* The photos have a black backdrop, so "lighten" leaves only the lamp.
            The lit photo sits on top and fades in as the lamp scrolls into view. */}
        <div className="relative max-w-[34rem] mix-blend-lighten md:col-span-6 md:col-start-7 md:row-start-1">
          <img
            src={studio.image.unlit}
            alt=""
            width={640}
            height={801}
            loading="lazy"
            className="w-full"
          />
          <img
            src={studio.image.src}
            alt={studio.image.alt}
            width={640}
            height={801}
            loading="lazy"
            className="lamp-lit absolute inset-0 w-full"
          />
        </div>
        <div className="pb-20 pt-4 md:col-span-5 md:row-start-1 md:self-center md:py-24">
          <h2 className="text-title">{studio.lead}</h2>
          <p className="mt-6 max-w-[28rem] text-secondary/80">{studio.description}</p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="shell grid gap-x-8 gap-y-12 pt-section md:grid-cols-12">
      <h2 className="text-title md:col-span-4">Experience</h2>
      <ol className="space-y-12 md:col-span-8 md:col-start-5">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-x-8 gap-y-1 sm:grid-cols-8">
            <p className="text-primary/75 sm:col-span-3 lg:col-span-2">{job.period}</p>
            <div className="max-w-[30rem] sm:col-span-5 lg:col-span-6">
              <h3 className="font-medium">
                {job.role}, {job.company}
              </h3>
              <p className="mt-1 text-primary/75">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="shell grid gap-x-8 gap-y-12 pt-section md:grid-cols-12">
      <h2 className="text-title md:col-span-4">About</h2>
      <div className="md:col-span-8 md:col-start-5">
        <div className="max-w-[34rem] space-y-4">
          <p>{about.education}</p>
          <p>{about.languages}</p>
        </div>
        <dl className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {about.skills.map((skill) => (
            <div key={skill.name} className="max-w-[22rem]">
              <dt className="font-medium">{skill.name}</dt>
              <dd className="mt-1 text-primary/75">{skill.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="shell pt-section">
      <h2 className="text-title">Tell me what you’re working on.</h2>
      <a
        href={`mailto:${profile.email}`}
        className="link mt-8 inline-block text-[clamp(1.25rem,0.4rem+4.2vw,4rem)] font-light leading-tight tracking-[-0.03em]"
      >
        {profile.email}
      </a>
      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-block py-1 font-medium"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Studio />
        <About />
        <Contact />
      </main>
      <footer className="shell pb-10 pt-section text-primary/75">
        Last updated {lastUpdated}
      </footer>
    </>
  );
}
