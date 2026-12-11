import type { MediaPost } from "@/lib/content/types";

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Africa/Cairo",
});

/** Turns a YouTube or Vimeo link into an embeddable URL. Returns null for other links. */
export function embedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be")
      return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
    if (host === "youtube.com") {
      const id =
        u.searchParams.get("v") ??
        u.pathname.match(/\/(?:shorts|embed)\/([^/]+)/)?.[1];
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (host === "vimeo.com") {
      const id = u.pathname.match(/\/(\d+)/)?.[1];
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    // not a URL
  }
  return null;
}

export function MediaCard({ post }: { post: MediaPost }) {
  const embed = post.kind === "video" ? embedUrl(post.mediaUrl) : null;
  return (
    <article className="card-in card-lift card-bar flex flex-col overflow-hidden rounded-[20px] border border-line bg-surface">
      {post.kind === "image" && post.mediaUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- admin-provided URLs from any host
        <img
          src={post.mediaUrl}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover"
        />
      )}
      {post.kind === "video" &&
        post.mediaUrl &&
        (embed ? (
          <iframe
            src={embed}
            title={post.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full border-0"
          />
        ) : (
          <video
            src={post.mediaUrl}
            controls
            preload="metadata"
            className="aspect-video w-full bg-black"
          />
        ))}
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <span className="font-mono text-xs tracking-[0.06em] text-muted uppercase">
          {post.kind} ·{" "}
          <time dateTime={post.publishedAt}>
            {dateFmt.format(new Date(post.publishedAt))}
          </time>
        </span>
        <h3 className="text-xl font-semibold">{post.title}</h3>
        {post.body && (
          <p className="leading-relaxed whitespace-pre-line text-muted">
            {post.body}
          </p>
        )}
      </div>
    </article>
  );
}
