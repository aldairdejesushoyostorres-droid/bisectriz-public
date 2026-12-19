import { BRAND_NAME } from '../brand/name.js';

export const origin = 'https://bisectriz.com';

export function pageLabel({ title, canonical }) {
  if (canonical === '/') return BRAND_NAME + ' | ' + title;
  return canonical === '/acerca' ? title : title + ' | ' + BRAND_NAME;
}

// Use the same values for direct visits and navigation within the app.
export function searchTags(entry, indexable) {
  return [
    ['name', 'robots', entry && indexable ? 'index,follow' : 'noindex'],
    ['name', 'description', entry?.description],
    ['rel', 'canonical', entry && origin + entry.canonical],
    ['property', 'og:url', entry && origin + entry.canonical],
    ['property', 'og:type', entry && 'website'],
    ['property', 'og:title', entry && pageLabel(entry)],
    ['property', 'og:description', entry?.description],
    ['property', 'og:image', entry && origin + '/app/icon-512.png'],
    ['name', 'twitter:card', entry && 'summary'],
  ];
}

export function updateHead(head, entry, indexable) {
  for (const [key, name, value] of searchTags(entry, indexable)) {
    const tag = key === 'rel' ? 'link' : 'meta';
    const node = head.querySelector(`${tag}[${key}="${name}"]`);
    if (!value) {
      node?.remove();
      continue;
    }
    const el = node || head.ownerDocument.createElement(tag);
    el.setAttribute(key, name);
    el.setAttribute(tag === 'link' ? 'href' : 'content', value);
    if (!node) head.append(el);
  }
}
