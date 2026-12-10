import type { Metadata } from "next";
import { getMediaPosts } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { PageHero } from "@/components/martians/PageHero";
import { MediaCard } from "@/components/martians/MediaCard";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Media",
  description: "Photos, videos and news from Martians.",
  alternates: { canonical: "/media" },
};

export default async function MediaPage() {
  const posts = await getMediaPosts();
  return (
    <MartiansShell>
      <PageHero eyebrow="Media" title="News, photos and videos from Martians" />
      <Container className="pb-28">
        {posts.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line-strong p-10 text-center text-muted">
            Nothing here yet. Check back soon.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <MediaCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </Container>
    </MartiansShell>
  );
}
