import site from '../data/site.json';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a site path with the base path (needed only for the github.io preview address). */
export function url(path) {
  if (/^https?:|^mailto:|^#/.test(path)) return path;
  return base + path;
}

/** Image source. PUBLIC_REMOTE_IMAGES=1 uses the old WordPress copies (for previews before the files are downloaded). */
export function img(key) {
  const i = site.images[key];
  const src = import.meta.env.PUBLIC_REMOTE_IMAGES === '1' ? i.original : url('/images/' + i.file);
  return { src, alt: i.alt };
}

export function formatDate(d) {
  return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** All posts, newest first. Each post's URL matches the old WordPress address, /YYYY/MM/DD/slug/. */
export function getPosts() {
  const mods = import.meta.glob('../posts/*.md', { eager: true });
  return Object.entries(mods)
    .map(([file, m]) => {
      const slug = file.split('/').pop().replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
      const date = String(m.frontmatter.date).slice(0, 10);
      const [year, month, day] = date.split('-');
      return {
        title: m.frontmatter.title,
        date, year, month, day, slug,
        order: m.frontmatter.order ?? 0,
        href: `/${year}/${month}/${day}/${slug}/`,
        Content: m.Content,
        raw: m.rawContent ? m.rawContent() : '',
      };
    })
    .sort((a, b) => (b.date + b.order).localeCompare(a.date + a.order));
}

export function getArchives(posts) {
  const months = new Map();
  for (const p of posts) {
    const key = `${p.year}/${p.month}`;
    if (!months.has(key)) {
      const label = new Date(`${p.year}-${p.month}-01T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
      months.set(key, { year: p.year, month: p.month, label, href: `/${p.year}/${p.month}/`, posts: [] });
    }
    months.get(key).posts.push(p);
  }
  return [...months.values()];
}
