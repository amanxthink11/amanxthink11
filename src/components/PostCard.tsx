import Link from "next/link";
import Tape from "@/components/ui/Tape";
import { formatDate, type PostMeta } from "@/lib/blog";

const TILT = ["lg:-rotate-1", "lg:rotate-1", "lg:-rotate-[0.5deg]"];

interface PostCardProps {
  post: PostMeta;
  index: number;
  /** Heading level inside the card: h2 on the blog index, h3 inside a home-page section. */
  as?: "h2" | "h3";
  /** Fade in on scroll. Only for pages that mount RevealOnScroll, or the card stays hidden. */
  reveal?: boolean;
}

/** A taped paper card for one post; the stretched link makes the whole card clickable. */
export default function PostCard({ post, index, as: Heading = "h3", reveal = false }: PostCardProps) {
  return (
    <article
      data-reveal={reveal ? "" : undefined}
      className={`relative flex h-full flex-col bg-paper p-6 text-paper-ink shadow-paper transition-transform hover:rotate-0 ${TILT[index % TILT.length]}`}
    >
      <Tape className="-top-3 left-6 -rotate-3" />
      <p className="label-sign text-red">{post.kicker ?? "Guide"}</p>
      <Heading className="mt-3 font-sign text-2xl leading-tight">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-yellow">
          {post.title}
        </Link>
      </Heading>
      <p className="mt-3 text-sm leading-relaxed text-paper-meta">{post.description}</p>
      <p className="mt-auto pt-5 label-sign text-[0.625rem] text-paper-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
      </p>
    </article>
  );
}
