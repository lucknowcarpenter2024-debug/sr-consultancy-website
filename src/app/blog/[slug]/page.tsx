import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CtaBand, Faq, PageHero } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/seo-global";
import { site } from "@/lib/site";

export const generateStaticParams = () => blogPosts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
        mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PageHero
        eyebrow={`${post.category} · ${post.readTime}`}
        title={post.title}
        text={post.excerpt}
        crumbs={[{ href: "/blog/", label: "Blog" }, { label: post.category }]}
      />

      <article className="py-20">
        <div className="wrap max-w-3xl space-y-10">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-2xl text-ink">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-[16px] leading-relaxed text-slate-700">{p}</p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 rounded-2xl border border-line bg-navy-50/40 p-6 text-[15.5px] text-slate-700">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Icon name="check" className="mt-0.5 size-5 flex-none text-brand" stroke={2} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {post.faqs.length > 0 && (
            <div className="pt-6">
              <h2 className="mb-5 text-2xl text-ink">Frequently Asked Questions</h2>
              <Faq items={post.faqs} />
            </div>
          )}

          <div className="border-t border-line pt-10">
            <h3 className="mb-5 text-lg text-ink">More Engineering Guides</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}/`} className="card p-4 hover:border-brand">
                  <div className="text-xs font-semibold uppercase text-brand">{r.category}</div>
                  <div className="mt-1.5 text-[14.5px] font-medium text-ink">{r.title}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
