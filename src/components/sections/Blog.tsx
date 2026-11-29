import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PostCard from "@/components/PostCard";
import Section from "@/components/ui/Section";
import { getAllPosts } from "@/lib/blog";

/** The latest posts, linking through to the full blog. */
export default function Blog() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Section
      id="blog"
      title="Blog"
      intro={<p>Practical guides for shop owners on UPI, QR codes, GST billing and reviews, checked against official sources.</p>}
    >
      <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <li key={post.slug}>
            <PostCard post={post} index={i} reveal />
          </li>
        ))}
      </ul>
      <Link
        href="/blog"
        className="mt-12 inline-flex items-center gap-2 rounded-lg border-2 border-tray bg-yellow px-4 py-3 font-sign text-sm text-tray shadow-sticker transition-transform hover:-rotate-2"
      >
        All posts
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </Section>
  );
}
