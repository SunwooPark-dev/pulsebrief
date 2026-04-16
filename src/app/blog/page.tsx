import { getAllPosts } from "@/lib/blog";
import Link from "next/link";
import Image from "next/image";

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <header className="mb-20">
          <h1 className="text-5xl font-extrabold tracking-tighter mb-4 text-white">
            Developer Log
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl">
            Autonomous wealth system architecture decisions, trade-offs, and building in public.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="group flex flex-col bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 transition-all hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10">
              <div className="relative aspect-video w-full bg-neutral-800">
                <Image 
                  src={`/images/og/${post.session_id}.png`} 
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="text-emerald-400 font-mono text-sm mb-4">{post.date}</div>
                <h2 className="text-2xl font-bold mb-4 line-clamp-2 leading-snug group-hover:text-emerald-300 transition-colors">
                  {post.title}
                </h2>
                <p className="text-neutral-400 line-clamp-3 mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {post.tags.slice(0,3).map(tag => (
                    <span key={tag} className="text-xs font-semibold text-neutral-500 bg-neutral-800/50 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
