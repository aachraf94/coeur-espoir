import { notFound } from "next/navigation";
import { PageTitle } from "@/components/ui";
import { getPublishedPost } from "@/features/posts/service";
import { formatDate } from "@/lib/format";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPublishedPost((await params).slug);
  if (!post?.publishedAt) notFound();
  const byline = [formatDate(post.publishedAt), post.author?.name].filter(Boolean).join(" · ");
  return (
    <article className="mx-auto max-w-2xl">
      <PageTitle intro={byline}>{post.title}</PageTitle>
      <div className="leading-7 whitespace-pre-line">{post.content}</div>
    </article>
  );
}
