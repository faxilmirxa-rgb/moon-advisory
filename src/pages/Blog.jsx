import { Link } from "react-router-dom";
import { Section } from "../components/primitives/Section";
import { Container } from "../components/primitives/Container";
import { Heading } from "../components/primitives/Heading";
import { Text } from "../components/primitives/Text";
import { BLOG_POSTS } from "../lib/blog-posts";

const BRASS = "#C9A227";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PostCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group relative flex flex-col gap-4 border-t border-new-moon/10 py-8 first:border-t-0 md:flex-row md:items-baseline md:justify-between md:gap-8"
    >
      <div className="flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em] text-ash md:w-40 md:shrink-0">
        <span className="h-[3px] w-[3px] rounded-full" style={{ backgroundColor: BRASS }} />
        {post.tag}
      </div>

      <div className="flex-1">
        <Heading level={3} as="h2" className="transition-colors duration-300 group-hover:text-signal-dim">
          {post.title}
        </Heading>
        <Text muted className="mt-3 max-w-2xl">
          {post.excerpt}
        </Text>
      </div>

      <div className="flex shrink-0 items-center gap-2 font-body text-[11px] uppercase tracking-[0.2em] text-ash md:w-40 md:flex-col md:items-end md:gap-1">
        <span>{formatDate(post.date)}</span>
        <span className="text-ash/60">{post.readTime}</span>
      </div>
    </Link>
  );
}

export default function Blog() {
  return (
    <Section tone="light" className="min-h-screen">
      <Container>
        <Heading level={1}>Blog</Heading>
        <Text muted className="mt-4 max-w-xl">
          Notes on strategy, operations, and the systems behind decisions that hold up.
        </Text>

        <div className="mt-16">
          {BLOG_POSTS.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
