import type { Metadata } from "next";
import { getAllContentSlugs, getPageContent } from "@/lib/content";
import { getIssue } from "@/lib/newsletter";
import { ContentDetailPage } from "@/components/shared/ContentDetailPage";
import { NewsletterIssue } from "@/components/newsletter/NewsletterIssue";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getAllContentSlugs("news");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageContent(`news/${decodeURIComponent(slug)}.md`);
  return {
    title: (page?.frontmatter.title as string) || slug,
    description: page?.frontmatter.description as string | undefined,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const sponsor = <SponsorSlot slot="newsletter" target={decoded} className="mb-10" />;

  // Newsletter issues get the magazine layout. For now only issues that opt in
  // with `layout: premium`; anything else keeps the plain article page.
  const page = await getPageContent(`news/${decoded}.md`);
  const issue = page?.frontmatter.layout === "premium" ? await getIssue(decoded) : null;
  if (issue) {
    return <NewsletterIssue issue={issue} sponsor={sponsor} footer={<NewsletterSignup />} />;
  }

  return (
    <ContentDetailPage
      section="news"
      sectionLabel="News"
      slug={slug}
      sponsor={sponsor}
      footer={<NewsletterSignup />}
    />
  );
}
