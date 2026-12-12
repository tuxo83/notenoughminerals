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
if (problems.length) { console.error('REFUSED by tools/check-content.mjs (see METHOD.md):\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`content: ${files.length} files follow METHOD.md`);
