/* EVERY POST FOLLOWS METHOD.md, CHECKED BY A MACHINE, NOT BY GOOD WILL.
 *
 * Run by hooks/pre-commit and by the publish workflow (so a commit made
 * without the hooks is still stopped before it reaches the site).
 *
 * For each Markdown file under content/:
 *   1. front matter with title, date and description;
 *   2. plain Markdown: no generator shortcodes ({{< >}}, {{% %}}), so posts
 *      move unchanged to another tool;
 *   3. HTML only from a short list of basic tags (outside code);
 * and for each post under content/posts/ that is not a draft:
 *   4. a review record reviews/<post>.md with at least two "## Round"
 *      sections: the persona loops of METHOD.md, written down.
 * And in every text a reader sees (content/, layouts/, reviews/ with the
 * social posts, static/*.html):
 *   5. the site's name written as the charter says, NotEnoughMinerals.eu;
 *      in an address after "://" (a link's target) any case is fine.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const ALLOWED = new Set(['details', 'summary', 'br', 'sup', 'sub', 'kbd', 'abbr']);
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') && files.push(p); } };
walk(join(root, 'content'));

const problems = [];
for (const file of files) {
    const rel = relative(root, file);
    const text = readFileSync(file, 'utf8');
    const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!fm) { problems.push(`${rel}: no front matter (--- ... ---) at the top`); continue; }
    const head = fm[1];
    const has = (k) => new RegExp(`^${k}\\s*[:=]`, 'm').test(head);
    const isPost = rel.startsWith('content/posts/');
    for (const k of isPost ? ['title', 'date', 'description'] : ['title']) if (!has(k)) problems.push(`${rel}: front matter lacks "${k}"`);
    // Text outside code: fenced blocks and inline code may show anything.
    const body = text.slice(fm[0].length).replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, '');
    if (/\{\{[<%]/.test(body)) problems.push(`${rel}: generator shortcode ({{< or {{%): plain Markdown only`);
    for (const m of body.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>/g)) {
        if (/^https?:/i.test(m[1])) continue;
        if (!ALLOWED.has(m[1].toLowerCase())) problems.push(`${rel}: HTML tag <${m[1]}> not allowed (allowed: ${[...ALLOWED].join(', ')})`);
    }
    if (isPost && !/^draft\s*[:=]\s*true/m.test(head)) {
        const review = join(root, 'reviews', basename(file));
        if (!existsSync(review)) problems.push(`${rel}: no review record reviews/${basename(file)} (persona loops, see METHOD.md)`);
        else if ((readFileSync(review, 'utf8').match(/^## Round/gm) || []).length < 2) problems.push(`reviews/${basename(file)}: fewer than two "## Round" sections`);
    }
}
/* 5. The name as the charter writes it. */
const NAME = 'NotEnoughMinerals.eu';
const seen = [];
const walkAll = (d, keep) => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walkAll(p, keep) : keep(p) && seen.push(p); } };
walkAll(join(root, 'content'), (p) => p.endsWith('.md'));
walkAll(join(root, 'layouts'), (p) => /\.(html|md)$/.test(p));
walkAll(join(root, 'reviews'), (p) => p.endsWith('.md'));
walkAll(join(root, 'static'), (p) => p.endsWith('.html'));
for (const file of seen) {
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
        for (const m of line.matchAll(/notenoughminerals\.eu/gi)) {
            if (m[0] === NAME || line.slice(Math.max(0, m.index - 3), m.index) === '://') continue;
            problems.push(`${relative(root, file)}:${i + 1}: write the site's name "${NAME}" (charter), not "${m[0]}"`);
        }
    });
}
if (problems.length) { console.error('REFUSED by tools/check-content.mjs (see METHOD.md):\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`content: ${files.length} files follow METHOD.md`);
