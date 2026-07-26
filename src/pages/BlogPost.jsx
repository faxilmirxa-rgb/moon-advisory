import { Link, useParams } from "react-router-dom";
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

export default function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Section tone="light" className="flex min-h-screen items-center">
        <Container>
          <Heading level={2}>Post not found</Heading>
          <Text muted className="mt-4">
            That article doesn't exist, or has moved.
          </Text>
          <Link
            to="/blog"
            className="mt-8 inline-block font-body text-[13px] uppercase tracking-[0.2em] text-signal-dim"
          >
            &larr; Back to Blog
          </Link>
        </Container>
      </Section>
    );
  }

  return (
    <Section tone="light" className="min-h-screen">
      <Container className="max-w-[820px]">
        <Link
          to="/blog"
          className="font-body text-[11px] uppercase tracking-[0.25em] text-ash transition-colors hover:text-new-moon"
        >
          &larr; Blog
        </Link>

        <div className="mt-8 flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em] text-ash">
          <span className="h-[3px] w-[3px] rounded-full" style={{ backgroundColor: BRASS }} />
          {post.tag}
          <span className="text-ash/50">&middot;</span>
          <span>{formatDate(post.date)}</span>
          <span className="text-ash/50">&middot;</span>
          <span>{post.readTime}</span>
        </div>

        <Heading level={1} className="mt-4">
          {post.title}
        </Heading>

        <div className="mt-6 h-px w-full bg-new-moon/10" />

        <div className="mt-10 flex flex-col gap-6">
          {post.content.map((paragraph, i) => (
            <Text key={i} size="lg">
              {paragraph}
            </Text>
          ))}
        </div>
      </Container>
    </Section>
  );
}
