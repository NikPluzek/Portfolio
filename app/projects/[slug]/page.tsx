import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import ProjectGallery from "@/components/ProjectGallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projects } from "@/content/projects";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${site.name}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/#projects">
          <ArrowLeft />
          All projects
        </Link>
      </Button>

      <header className="mt-6">
        {project.status && (
          <Badge variant="accent" className="mb-4">
            {project.status}
          </Badge>
        )}
        <h1 className="font-serif text-4xl text-white sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
          {project.summary}
        </p>

        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link, i) => {
              const isGithub = link.href.includes("github.com");
              return (
                <Button
                  key={link.href}
                  asChild
                  variant={i === 0 ? "default" : "outline"}
                >
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {isGithub ? <GithubIcon /> : <ExternalLink />}
                    {link.label}
                  </a>
                </Button>
              );
            })}
          </div>
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-10">
          <ProjectGallery images={project.images ?? []} />

          <section className="space-y-4 text-lg leading-relaxed text-white/80">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          {project.highlights && project.highlights.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl text-white">Highlights</h2>
              <ul className="mt-4 space-y-3 text-white/80">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#f08a2c]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside>
          <Card className="lg:sticky lg:top-8">
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {project.role && (
                <div>
                  <p className="text-xs tracking-widest text-white/50 uppercase">
                    Role
                  </p>
                  <p className="mt-1 text-white/90">{project.role}</p>
                </div>
              )}
              <div>
                <p className="text-xs tracking-widest text-white/50 uppercase">
                  Built with
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Badge>{tag}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8"
      >
        <Button asChild variant="ghost" className="-ml-5">
          <Link href="/#projects">
            <ArrowLeft />
            Back to all projects
          </Link>
        </Button>
        {next.slug !== project.slug && (
          <Button asChild variant="outline">
            <Link href={`/projects/${next.slug}`}>
              Next: {next.title}
              <ArrowRight />
            </Link>
          </Button>
        )}
      </nav>
    </main>
  );
}
