import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CasePage } from "@/components/CasePage";
import { dictionaries } from "@/content";
import { projectMetadata } from "@/lib/seo";

const dict = dictionaries.fr;
const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return dict.projects.find((project) => project.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => dict.projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/fr/work/[slug]">): Promise<Metadata> {
  return projectMetadata(dict, await find(params));
}

export default async function Page({ params }: PageProps<"/fr/work/[slug]">) {
  return <CasePage dict={dict} project={await find(params)} />;
}
