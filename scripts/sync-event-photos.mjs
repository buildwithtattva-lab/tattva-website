// Reads every photo and video in the Cloudinary folders "tattva ai/events/<event-slug>"
// and writes src/content/event-photos.json, grouped by event slug.
// Runs before every build (npm "prebuild"). Without Cloudinary credentials it keeps the
// committed file and exits cleanly, so a build never fails on missing keys.
//
// Credentials (from the environment, .env or .env.local), any of:
//   CLOUDINARY_URL=cloudinary://<key>:<secret>@<cloud>
//   CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET (+ CLOUDINARY_CLOUD_NAME)
//   api_key + api_secret (+ cloud_name)
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const outputPath = path.join(root, 'src', 'content', 'event-photos.json');
const eventsRoot = 'tattva ai/events';

const readEnvFile = async (file) => {
  try {
    const text = await readFile(path.join(root, file), 'utf8');
    return Object.fromEntries(
      text.split(/\r?\n/)
        .filter((line) => line.includes('=') && !line.trim().startsWith('#'))
        .map((line) => {
          const i = line.indexOf('=');
          return [line.slice(0, i).trim().replace(/^export\s+/, '').toLowerCase(), line.slice(i + 1).trim().replace(/^["']|["']$/g, '')];
        })
    );
  } catch {
    return {};
  }
};

const loadCredentials = async () => {
  const fromProcess = Object.fromEntries(Object.entries(process.env).map(([k, v]) => [k.toLowerCase(), v]));
  const env = { ...(await readEnvFile('.env')), ...(await readEnvFile('.env.local')), ...fromProcess };
  let apiKey = env.cloudinary_api_key || env.api_key;
  let apiSecret = env.cloudinary_api_secret || env.api_secret;
  let cloudName = env.cloudinary_cloud_name || env.cloud_name || env.vite_cloudinary_cloud_name || 'douykqzxx';
  if (env.cloudinary_url) {
    const url = new URL(env.cloudinary_url);
    apiKey = decodeURIComponent(url.username);
    apiSecret = decodeURIComponent(url.password);
    cloudName = url.hostname;
  }
  return { apiKey, apiSecret, cloudName };
};

const main = async () => {
  const { apiKey, apiSecret, cloudName } = await loadCredentials();
  if (!apiKey || !apiSecret) {
    console.warn('sync-event-photos: no Cloudinary credentials, keeping the committed event-photos.json');
    return;
  }

  const auth = `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')}`;
  const resources = [];
  let cursor;
  do {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/resources/search`, {
      method: 'POST',
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        expression: `asset_folder:"${eventsRoot}/*"`,
        max_results: 500,
        sort_by: [{ created_at: 'asc' }],
        ...(cursor ? { next_cursor: cursor } : {})
      })
    });
    if (!response.ok) throw new Error(`Cloudinary search failed (${response.status}): ${await response.text()}`);
    const data = await response.json();
    resources.push(...(data.resources || []));
    cursor = data.next_cursor;
  } while (cursor);

  const byEvent = {};
  for (const r of resources) {
    const slug = (r.asset_folder || '').slice(eventsRoot.length + 1).split('/')[0];
    if (!slug) continue;
    (byEvent[slug] ||= []).push({
      id: r.public_id,
      type: r.resource_type,
      width: r.width,
      height: r.height
    });
  }

  const sorted = Object.fromEntries(Object.keys(byEvent).sort().map((k) => [k, byEvent[k]]));
  await writeFile(outputPath, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
  const total = Object.values(sorted).reduce((n, list) => n + list.length, 0);
  console.log(`sync-event-photos: ${total} items in ${Object.keys(sorted).length} event folders`);
};

main().catch((error) => {
  console.warn(`sync-event-photos: ${error.message}; keeping the committed event-photos.json`);
});
