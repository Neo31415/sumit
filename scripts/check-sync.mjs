#!/usr/bin/env node
// Verifies that index.html stays in sync with js/wedding-data.js.
// Usage: node scripts/check-sync.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const { weddingData: data } = await import(pathToFileURL(join(root, 'js', 'wedding-data.js')).href);

const errors = [];

const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function metaContent(selectorAttr, selectorValue) {
  const tags = html.match(/<meta\b[^>]*>/g) || [];
  for (const tag of tags) {
    if (new RegExp(`${selectorAttr}\\s*=\\s*"${selectorValue}"`).test(tag)) {
      const m = tag.match(/content\s*=\s*"([^"]*)"/);
      return m ? decode(m[1]) : '';
    }
  }
  return undefined;
}

function expectEqual(label, actual, expected) {
  if (actual !== expected) errors.push(`${label}: index.html has ${JSON.stringify(actual)} but wedding-data.js has ${JSON.stringify(expected)}`);
}

// 1. Static tags read by social crawlers (they do not run JavaScript).
const ogImageUrl = new URL(data.media.ogImage, data.social.url).href;
expectEqual('<title>', decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || ''), data.social.title);
expectEqual('meta description', metaContent('name', 'description'), data.social.description);
expectEqual('og:site_name', metaContent('property', 'og:site_name'), data.social.siteName);
expectEqual('og:title', metaContent('property', 'og:title'), data.social.title);
expectEqual('og:description', metaContent('property', 'og:description'), data.social.description);
expectEqual('og:url', metaContent('property', 'og:url'), data.social.url);
expectEqual('og:image', metaContent('property', 'og:image'), ogImageUrl);
expectEqual('og:image:secure_url', metaContent('property', 'og:image:secure_url'), ogImageUrl);
expectEqual('og:image:width', metaContent('property', 'og:image:width'), data.social.imageWidth);
expectEqual('og:image:height', metaContent('property', 'og:image:height'), data.social.imageHeight);
expectEqual('og:image:alt', metaContent('property', 'og:image:alt'), data.social.imageAlt);
expectEqual('og:locale', metaContent('property', 'og:locale'), data.social.locale);
expectEqual('twitter:title', metaContent('name', 'twitter:title'), data.social.title);
expectEqual('twitter:description', metaContent('name', 'twitter:description'), data.social.description);
expectEqual('twitter:image', metaContent('name', 'twitter:image'), ogImageUrl);

// 2. Guest-facing strings must not be hardcoded in the HTML body.
const body = html.slice(html.indexOf('<body'));
const visibleText = decode(body.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' '));
const collect = (value, out = []) => {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collect(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collect(v, out));
  return out;
};
const guestStrings = collect({
  hosts: data.hosts, family: data.family, event: data.event, venue: { name: data.venue.name, address: data.venue.address, parkingNote: data.venue.parkingNote },
  schedule: data.schedule, labels: data.labels, rsvp: { buttonText: data.rsvp.buttonText, message: data.rsvp.message }, footer: data.footer
}).map((s) => s.trim()).filter((s) => s.length >= 8 && !/^(https?:|assets\/|\d{4}-)/.test(s));
for (const text of new Set(guestStrings)) {
  if (visibleText.includes(text)) errors.push(`hardcoded in index.html (should be rendered from wedding-data.js): ${JSON.stringify(text)}`);
}

// 3. Every id main.js writes into must exist in index.html.
const mainJs = readFileSync(join(root, 'js', 'main.js'), 'utf8');
const setTextIds = [...mainJs.matchAll(/setText\('([A-Za-z0-9_-]+)'/g)].map((m) => m[1]);
for (const id of new Set(setTextIds)) {
  if (!new RegExp(`id\\s*=\\s*"${id}"`).test(html)) errors.push(`main.js writes to #${id} but index.html has no such element`);
}

// 4. Referenced local assets must exist.
for (const [key, value] of Object.entries({ ...data.media, bridePhoto: data.couple.bridePhoto })) {
  if (!value) continue;
  try { readFileSync(join(root, value)); } catch { errors.push(`missing asset for ${key}: ${value}`); }
}

if (errors.length) {
  console.error(`Sync check FAILED (${errors.length}):`);
  errors.forEach((e) => console.error(` - ${e}`));
  process.exit(1);
}
console.log('Sync check passed: index.html matches js/wedding-data.js.');
