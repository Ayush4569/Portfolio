import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { ContactSection } from "@/components/contact-section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

export const dynamic = "force-static";
const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <Image
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  width={112}
                  height={112}
                  priority
                  className="object-cover rounded-full border"
                />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="resume">
        <BlurFade inView={true}>
          <div className="flex items-center gap-4 mb-4">
            <Link
              href="/resume.pdf"
              target="_blank"
              className="inline-flex items-center rounded-md border px-3 py-1 text-sm font-semibold transition-colors focus:outline-none  focus:ring-ring border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80"
            >
              View Resume
            </Link>
          </div>
        </BlurFade>
      </section>
      <section id="about">
        <BlurFade inView={true}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade inView={true}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade inView={true}>
            <h2 className="text-xl font-bold">
              Education
            </h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade key={education.school} inView={true}>
              <ResumeCard
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade inView={true}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} inView={true}>
                <Badge>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="experience">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade inView={true}>
            <h2 className="text-xl font-bold">Experience</h2>
          </BlurFade>
          <div className="flex flex-col gap-y-3">
            {DATA.work.map((work, index) => (
              <BlurFade key={`${work.company}-${index}`} inView={true}>
                <div className="w-full rounded-xl border bg-card p-4 sm:p-5 text-card-foreground shadow-sm transition hover:shadow-md hover:border-primary/40">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-base sm:text-lg tracking-tight">
                        {work.company}
                      </h3>
                      {work.badges?.map((badge, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs sm:text-sm font-medium tabular-nums text-muted-foreground">
                      {work.start} - {work.end}
                    </div>
                  </div>

                  <div className="text-sm font-medium text-foreground/90 mt-1">
                    {work.title}
                  </div>

                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {work.description}
                  </p>

                  {work.highlights && (
                    <ul className="mt-2.5 space-y-1.5 list-disc list-outside ml-4 text-xs sm:text-sm text-muted-foreground">
                      {work.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="leading-relaxed">
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {work.technologies && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {work.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-[10px] sm:text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="projects">
        <div className="space-y-12 w-full ">
          <BlurFade inView={true}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  Proof of Work
                </span>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  I’ve worked on several projects to apply what i have learnt so far,progressing from foundational concepts to more complex, production ready applications. Here are a few of my favorites
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.map((project, id) => (
              <BlurFade key={project.title} inView={true}>
                <ProjectCard
                  href={project.href}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
