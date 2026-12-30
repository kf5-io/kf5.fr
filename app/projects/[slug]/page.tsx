import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectSlugs, type ProjectData } from "@/lib/projects";
import { MDXRemote } from "next-mdx-remote/rsc";
import Footer from "@/app/components/Footer/Footer";
import ProjectHeader from "@/app/components/Project/ProjectHeader";
import LightGalleryWrapper from "@/app/components/Gallery/LightGalleryWrapper";
import MdxLightboxImage from "@/app/components/Gallery/MdxLightboxImage";
import toolsList from "./tools.json";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ""),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const project = getProjectBySlug(slug);
    return {
      title: `${project.frontmatter.project} - KF5`,
      description: project.frontmatter.description,
      openGraph: { type: "article", siteName: "KF5", locale: "fr_FR", url: "./", images: project.frontmatter.image },
    };
  } catch {
    return {
      title: "Projet non trouvé",
    };
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  let project: ProjectData;
  try {
    project = getProjectBySlug(slug);
  } catch {
    notFound();
  }

  const { title, description, date, tags, tools, image, logo, accentColor, backgroundColor, paperColor } = project.frontmatter;

  return (
    <div className="flex flex-col min-h-screen items-center justify-start pt-3 md:pt-5 lg:pt-12 overflow-x-hidden gap-8 pb-4 px-3 md:px-6 lg:px-0 bg-(--page-bg)">
      <div
        className="w-full h-full fixed top-0 left-0 z-0 opacity-50"
        style={{
          background: `linear-gradient(180deg, ${accentColor} 0%, var(--page-bg) 40%)`,
        }}
      ></div>

      <main className="flex min-w-0 w-full max-w-4xl flex-col bg-(--paper) rounded-2xl lg:rounded-3xl overflow-hidden z-1">
        <ProjectHeader image={image} logo={logo} title={title} accentColor={accentColor} />

        <div className="flex flex-row w-full items-center justify-center gap-2 mt-6 flex-wrap px-5">
          <span className="px-3 py-1.5 rounded-full text-sm font-semibold" style={{ backgroundColor: accentColor, color: "#fff" }}>
            {new Date(date).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
            })}
          </span>

          {tags.map((tag) => (
            <span key={tag} className="px-3 py-1.5 border border-neutral-300 rounded-full text-sm">
              {tag}
            </span>
          ))}
        </div>

        {tools && tools.length > 0 && (
          <div className="flex flex-row w-full items-center justify-center gap-6 gap-y-4 mt-4 flex-wrap px-5">
            {tools.map((tool) => {
              const toolInfo = (toolsList as Record<string, { label: string; icon: string; url: string }>)[tool];
              if (!toolInfo) return null;
              return (
                <a key={tool} className="flex items-center gap-2 text-md font-medium link-hidden" href={toolInfo.url} target="_blank" rel="noopener noreferrer">
                  <Image src={toolInfo.icon} alt={toolInfo.label} width={24} height={24} />
                  {toolInfo.label}
                </a>
              );
            })}
          </div>
        )}

        <h1 className="mt-8 px-6 text-center text-3xl md:text-4xl tracking-tight font-semibold">{title}</h1>

        <div className="prose prose-lg prose-blue dark:prose-invert max-w-none p-6 lg:p-12">
          <MDXRemote source={project.content} components={{ img: MdxLightboxImage, MdxLightboxImage, LightGalleryWrapper }} />
        </div>

        <style>{`
        :root {
          --accent-color: ${accentColor || '#3B82F6'};
          --plyr-color-main: ${accentColor || '#3B82F6'} !important;
          --page-bg: ${backgroundColor};
          --paper: ${paperColor};
        }
        [data-theme="dark"] {
          --accent-color: color-mix(in oklab, ${accentColor || '#3B82F6'} 55%, white);
          --page-bg: color-mix(in oklab, ${accentColor || '#3B82F6'} 10%, var(--background));
          --paper: var(--sheet);
        }
        .prose a {
          color: var(--accent-color);
          text-decoration: none;
          text-underline-offset: 3px;
        }
        .prose a:hover {
          text-decoration: underline;
        }
      `}</style>
      </main>

      <div className="z-2 w-full flex items-center justify-center">
        <Footer backgroundColor="var(--page-bg)" />
      </div>
    </div>
  );
}
