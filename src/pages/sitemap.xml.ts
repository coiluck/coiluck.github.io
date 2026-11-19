import type { APIContext } from 'astro';
import { getSortedPosts, getListedPosts, getAllTags, getPostsByTag, POSTS_PER_PAGE } from '../utils/getPosts';
import { blogPath, tagPath, postPath } from '../utils/paths';
import getPostMetadata from '../utils/postMetadata';
import type { BlogPost } from '../utils/type';

function getPageNumbers(posts: BlogPost[]): number[] {
  const lastPage = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  return Array.from({ length: lastPage }, (_, i) => i + 1);
}

export async function GET(context: APIContext) {
  if (!context.site) throw new Error('site is not configured in astro.config.ts');

  const posts = await getSortedPosts();
  const publicPosts = getListedPosts(posts);

  const tags = getAllTags(publicPosts);

  const paths = [
    '/',
    '/about/',
    '/content/',
    ...getPageNumbers(publicPosts).map((page) => blogPath(page)),
    ...tags.flatMap((tag) => getPageNumbers(getPostsByTag(publicPosts, tag)).map((page) => tagPath(tag, page))),
    ...publicPosts.map((post) => postPath(getPostMetadata(post).slug)),
  ];

  const urls = paths
    .map((path) => `<url><loc>${new URL(path, context.site).href}</loc></url>`)
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    }
  );
}
