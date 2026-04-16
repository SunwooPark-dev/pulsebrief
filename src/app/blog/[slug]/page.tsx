import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = await params;
  try {
    const post = getPostBySlug(s.slug);
    return {
      title: `${post.title} | Pulsebrief`,
      description: post.excerpt,
    };
  } catch {
    return { title: 'Post Not Found' };
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = await params;
  let post;
  try {
    post = getPostBySlug(s.slug);
  } catch {
    notFound();
  }

  // Find if we have an OG image for this session
  const ogImageUrl = `/images/og/${post.session_id}.png`;

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 py-20 px-6">
      <article className="max-w-3xl mx-auto">
        <header className="mb-12 text-center">
          <div className="flex gap-2 justify-center mb-6">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-neutral-800 text-neutral-300 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            {post.title}
          </h1>
          <p className="text-neutral-400">{post.date}</p>
        </header>

        <div className="relative w-full aspect-video mb-16 rounded-2xl overflow-hidden border border-neutral-800/50 shadow-2xl">
          <Image 
            src={ogImageUrl} 
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="prose prose-invert prose-emerald max-w-none 
                        prose-headings:font-bold prose-headings:tracking-tight 
                        prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:underline
                        prose-p:leading-relaxed prose-pre:bg-neutral-900 prose-pre:border prose-pre:border-neutral-800">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
