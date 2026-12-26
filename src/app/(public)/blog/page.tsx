import type { Metadata } from "next";
import Link from "next/link";
import { Card, Empty, PageTitle } from "@/components/ui";
import { listPublishedPosts } from "@/features/posts/service";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await listPublishedPosts();
  return (
    <>
      <PageTitle intro="Les nouvelles de l'association.">Blog</PageTitle>
      {posts.length === 0 && <Empty>Aucun article pour le moment.</Empty>}
      <div className="space-y-6">
        {posts.map((post) => (
          <Card key={post.id}>
            <h2 className="text-xl font-semibold">
              <Link href={`/blog/${post.slug}`} className="hover:text-brand">
                {post.title}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-slate-600">{post.publishedAt && formatDate(post.publishedAt)}</p>
            <p className="mt-3 line-clamp-3">{post.content}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
