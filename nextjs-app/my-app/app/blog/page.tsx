import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { getAllBlogPosts } from "@/lib/data/blog";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Blog | Miracle Ferrocast - Insights on Metal Casting",
  description: "Explore our blog for expert insights on metal casting, manufacturing processes, industry trends, and technical knowledge from Miracle Ferrocast.",
  keywords: ["metal casting blog", "foundry insights", "casting process", "manufacturing blog", "industrial casting"],
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <PageHeader
        title="Our Blog"
        subtitle="Expert insights, industry knowledge, and updates from the world of precision casting."
        breadcrumbs={[{ label: "Blog" }]}
      />

      {/* Blog Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <Link href={`/blog/${post.slug}`} className="block relative h-64 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d2127]/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1 bg-[#e04622] text-white text-sm font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col">
                  {/* Meta */}
                  <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-2xl font-bold text-[#1d2127] mb-4 group-hover:text-[#e04622] transition-colors">
                      {post.title}
                    </h2>
                  </Link>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-6 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Author & Link */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-[#e04622]/10 rounded-full flex items-center justify-center mr-3">
                        <User className="w-5 h-5 text-[#e04622]" />
                      </div>
                      <span className="text-sm font-medium text-[#1d2127]">
                        {post.author}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-[#e04622] font-medium hover:underline"
                    >
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-[#1d2127] mb-4">
              Stay Updated
            </h2>
            <p className="text-gray-600 mb-8">
              Subscribe to our newsletter for the latest insights on metal casting, 
              industry trends, and company updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e04622] focus:border-transparent"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-[#e04622] text-white font-medium rounded-md hover:bg-[#c73d1d] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
