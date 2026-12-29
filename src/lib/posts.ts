import { getCollection, type CollectionEntry } from 'astro:content';
import { sitePath } from './paths';
import { siteConfig } from '../site.config';

export type Post = CollectionEntry<'blog'> | CollectionEntry<'changelog'>;

export async function published(collection?: Post['collection']) {
  const [blog, changelog] = await Promise.all([
    getCollection('blog', post => !post.data.draft),
    getCollection('changelog', post => !post.data.draft),
  ]);
  return [...blog, ...changelog].filter(post => !collection || post.collection === collection)
    .sort((a,b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));
}

export function postPath(post: Post) {
  return sitePath('/' + post.collection + '/' + post.id.split('/').map(encodeURIComponent).join('/') + '/');
}

export function postLabel(post: Post) {
  return post.collection === 'blog' ? post.data.category : [post.data.version, post.data.kind].filter(Boolean).join(' · ');
}

export function dateLabel(post: Post) {
  return post.data.pubDate.toLocaleDateString(siteConfig.lang, {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}
