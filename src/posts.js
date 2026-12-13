const markdown = require.context('!!raw-loader!./blogs', false, /\.md$/);

function readPost(key) {
  const raw = markdown(key).default;
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*/);
  if (!match) return null;
  const metadata = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) metadata[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { ...metadata, body: raw.slice(match[0].length) };
}

export const posts = markdown.keys().map(readPost).filter(post => post?.slug);
