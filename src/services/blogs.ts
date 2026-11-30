import type {
  Blog,
  BlogCategory,
  BlogsResponse,
} from "@/src/components/sections/blog/BlogListingSection/BlogListingSection.types";
import { blogPosts } from "@/src/data/blogs";
import { sanitizeBlogHtml } from "@/src/lib/sanitizeHtml";

/**
 * Blog service backed by static content in `src/data/blogs.ts`.
 * The functions stay async so callers don't change if a CMS is added later.
 */

interface GetBlogsParams {
  page?: number;
  perPage?: number;
  category?: string;
}

function withSafeContent(blog: Blog): Blog {
  return { ...blog, content: sanitizeBlogHtml(blog.content) };
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function getBlogs({
  page = 1,
  perPage = 6,
  category = "All",
}: GetBlogsParams = {}): Promise<BlogsResponse> {
  const filtered =
    category && category.toLowerCase() !== "all"
      ? blogPosts.filter(
          (blog) => blog.category.toLowerCase() === category.toLowerCase(),
        )
      : blogPosts;

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;

  return {
    blogs: filtered.slice(start, start + perPage).map(withSafeContent),
    categories: [],
    pagination: {
      page,
      perPage,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  const counts = new Map<string, number>();
  for (const blog of blogPosts) {
    counts.set(blog.category, (counts.get(blog.category) ?? 0) + 1);
  }

  return Array.from(counts, ([name, count], index) => ({
    id: index + 1,
    name,
    slug: slugify(name),
    count,
  }));
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const blog = blogPosts.find((item) => item.slug === slug);
  return blog ? withSafeContent(blog) : null;
}
