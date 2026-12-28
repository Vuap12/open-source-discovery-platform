import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectDetails } from "@/components/ProjectDetails";
import {
  getProjectBySlug,
  getProjectPath,
  getProjects,
} from "@/lib/projects";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const path = getProjectPath(project);

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: path, ...feedAlternates },
    openGraph: {
      ...sharedOpenGraph,
      url: path,
      title: project.name,
      description: project.description,
    },
  };
}

function ProjectDetailsSkeleton() {
  return (
    <div className="page" aria-hidden="true">
      <div className="page-header">
        <div className="mx-auto mb-4 h-10 w-72 max-w-full rounded bg-black/10" />
        <div className="mx-auto h-5 w-96 max-w-full rounded bg-black/10" />
      </div>
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="h-5 w-full rounded bg-black/10" />
        <div className="h-5 w-4/5 rounded bg-black/10" />
        <div className="h-10 w-40 rounded bg-black/10" />
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectDetailsSkeleton />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}
