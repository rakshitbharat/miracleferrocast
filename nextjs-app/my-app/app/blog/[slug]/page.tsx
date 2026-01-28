import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ChevronRight } from "lucide-react";
import { getBlogPostBySlug, getBlogSlugs, getRecentPosts } from "@/lib/data/blog";
import { PageHeader } from "@/components/PageHeader";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.meta.title,
    description: post.meta.description,
    keywords: post.meta.keywords,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const recentPosts = getRecentPosts(3).filter((p) => p.id !== post.id);

  return (
    <>
      <PageHeader
        title={post.title}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Featured Image */}
              <div className="relative h-[400px] rounded-2xl overflow-hidden mb-8">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                <span className="px-4 py-1 bg-[#e04622]/10 text-[#e04622] text-sm font-medium rounded-full">
                  {post.category}
                </span>
                <span className="flex items-center text-gray-500 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span className="flex items-center text-gray-500 text-sm">
                  <Clock className="w-4 h-4 mr-2" />
                  {post.readTime}
                </span>
                <span className="flex items-center text-gray-500 text-sm">
                  <User className="w-4 h-4 mr-2" />
                  {post.author}
                </span>
              </div>

              {/* Content */}
              <div
                className="prose prose-lg max-w-none prose-headings:text-[#1d2127] prose-a:text-[#e04622] prose-a:no-underline hover:prose-a:underline"
                dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>').replace(/#{1,6}\s(.+)/g, (match, title) => {
                  const hashes = match.match(/#/g);
                  const level = hashes ? hashes.length : 1;
                  const sizes = ['text-3xl', 'text-2xl', 'text-xl', 'text-lg', 'text-base', 'text-sm'];
                  return `<h${level} class="${sizes[level-1]} font-bold mt-8 mb-4">${title}</h${level}>`;
                })}}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-[#1d2127] mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Back to Blog */}
              <div className="mt-12">
                <Link
                  href="/blog"
                  className="inline-flex items-center text-[#e04622] font-medium hover:underline"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back to Blog
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Recent Posts */}
              <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                <h3 className="text-xl font-bold text-[#1d2127] mb-6">
                  Recent Posts
                </h3>
                <div className="space-y-4">
                  {recentPosts.map((recentPost) => (
                    <Link
                      key={recentPost.id}
                      href={`/blog/${recentPost.slug}`}
                      className="flex items-start group"
                    >
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 mr-4">
                        <Image
                          src={recentPost.image}
                          alt={recentPost.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium text-[#1d2127] group-hover:text-[#e04622] transition-colors line-clamp-2">
                          {recentPost.title}
                        </h4>
                        <span className="text-sm text-gray-500">
                          {new Date(recentPost.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-[#1d2127] mb-6">
                  Categories
                </h3>
                <ul className="space-y-3">
                  {["Education", "Process", "Industry News", "Technology"].map((category) => (
                    <li key={category}>
                      <Link
                        href="#"
                        className="flex items-center text-gray-600 hover:text-[#e04622] transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 mr-2" />
                        {category}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
