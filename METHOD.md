# How NotEnoughMinerals is written

This file is the method behind every post. It is public on purpose: you can check how a post was made, and hold it to these rules.

## Who does what

- **tuxo83** chooses the topics, does the observations, measurements and code, checks the sources and decides what is published.
- **An AI assistant** drafts and phrases the text, builds the infographics and runs the reviews below, under tuxo83's supervision.
- **Reviewer personas** (in [`personas/`](personas/)) read every text before it is shown to tuxo83. They are prompts, not people.

## Rules for every post

1. **English first.** Posts, infographics and social posts are written in English. A French version may come in addition, never instead.
2. **One source per figure.** Every number links to where it comes from. Estimates say so, and give a range, not just a central value.
3. **No overclaim.** Say for whom, from which version, under which conditions. Credit the people whose decision made the result.
4. **Limits are part of the post.** What does not work, who is not concerned, what is still unmeasured.
5. **Corrections in the open.** A mistake is fixed in the post and marked as a correction.
6. **No real name, no employer.** The blog is written under a pseudonym; a repository check refuses any commit that would break it.

## Before writing: one post or several?

For each subject, decide first, and write the answer in the review record:

- **One post or a series?** One post per idea a reader can take away; a subject with several ideas becomes a short series, each post standing on its own and linking to the others.
- **Which networks, how many messages?** One message per post and per network where the subject truly belongs; never the same message everywhere, never a message without a real subject.
- **When?** Tied to a date that matters to the reader (a release, a deadline), not to our own calendar.

## Structure of a post

1. One **infographic** that sums the post up and can be shared on its own.
2. A **lead** of two or three sentences: what changed, for whom, how much.
3. The **detail**, under headings that say something.
4. **What it means for you**: who is concerned, what to do.
5. **Limits.**
6. **Sources**, numbered; the method behind an estimate goes there, folded.

## Infographics

- Few words (about 25), one giant number, no sentence that justifies itself.
- Estimates are marked as estimates, medians as medians.
- Readable on a phone, in light and dark contexts.
- Three variants are drawn, reviewed by the personas, and one is chosen.

## Review loops (before tuxo83 sees anything)

1. Draft, then render the page as it will appear on the site.
2. Take screenshots: phone and desktop, light and dark.
3. Each relevant persona reads independently: what works, what is a problem, what can improve. **Structure first**, then wording, then the visual on the screenshots.
4. Fix, then run a second loop (a third if the second still finds real problems).
5. Only then show tuxo83 one self-contained page: the post as on the site, plus the exact social posts with their images.

## Format of the files

Posts are plain Markdown (CommonMark) with a short front matter (title, date, categories, tags). When Markdown is not enough, only basic HTML tags are used, such as `<details>` for a folded section. No generator-specific shortcodes: the posts must move unchanged to any other tool. Links to other sites open in a new tab (done by the site, not written in the posts).

## Checked by a machine

`tools/check-content.mjs` runs before every commit (`hooks/pre-commit`) and before every publication (the workflow). It refuses a post with no front matter, a generator shortcode, an HTML tag outside the short allowed list, or no review record in `reviews/` with at least two rounds.

## Social posts

- **X:** the infographic and one or two sentences in the post itself; the link in a reply.
- **Reddit:** in a subreddit where the topic belongs, with sources; the link in a comment. No self-promotion without substance.
- **Hacker News:** a plain link with the post's title; no promotional wording.
- **No self-promotion.** A post on a network is about a real subject: it brings a real solution, or points to a real, argued opinion. Never "new blog", "new post" or "follow me" for their own sake.
- Nothing is posted without tuxo83's approval of the exact text.

## Timing

A post about a release is published the day that release ships, not before.

## Every post: the reader's path, never a dead end (owner rule, 13-12-2026)
1. Title and subtitle: the reader grasps the subject and its meaning.
2. Body: the detail, sourced.
3. Infographics: each one stands alone with one sentence, so readers can repost it.
4. Conclusion: open, or a clear next step for the reader — or says plainly there is nothing to do (it is automatic, wait for X). Never end on a problem alone.
5. One editorial-line persona per post, built with the owner from our exchanges and validated by him, used at every review.

The same path applies to every social post (X, Reddit, Hacker News, others): first line states the meaning, one sourced detail, the visual when there is one, and an open end or a next step for the reader (an action, a question, or the link to the post). Never a problem alone. Reviewed by the same personas, including the post's editorial-line persona.
