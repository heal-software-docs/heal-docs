# Contributing to the HEAL documentation

Thanks for helping improve the HEAL docs. Everything in this repository is public: leave passwords, keys, IP addresses, and customer names out of issues, comments, and pull requests.

## Report a problem

- On any page of [docs.healsoftware.ai](https://docs.healsoftware.ai), choose **Was this doc helpful? → No**, say what was missing, then choose **Continue on GitHub**. The issue opens with the page and version filled in.
- Or [open a docs feedback issue](https://github.com/heal-software-docs/heal-docs/issues/new?template=doc-feedback.yml) yourself.

## Propose a change

1. On the page, choose **Edit this doc**. GitHub opens the page's Markdown file. If you don't have write access, GitHub asks you to fork the repository first.
2. Make your change, choose **Commit changes**, then **Propose changes**, and create the pull request.
3. The checks build the site and review the wording of the lines you changed. A documentation writer reviews the change.

## What happens to your pull request

The pages are written in the HEAL Docs portal and synced here. When your change is accepted, the docs team applies it in the portal. It reaches this repository and the live site with the next sync, and your pull request is closed with a note saying so. A pull request is usually closed rather than merged; that's expected.

## Writing guidelines

- Start with what the reader is trying to do. Use numbered steps for procedures, one action per step.
- Write interface labels in **bold**, exactly as HEAL shows them.
- Use placeholders such as `<host-ip>` and `<password>` for addresses, hosts, and credentials.
- Link to another page by its file, relative to the page you're editing: `[Upgrade guide](upgrade-guide.md)`, or `upgrade-guide.md#section-id` for a section. The check fails if the page or section doesn't exist.
- Use the product names in `.github/styles/config/vocabularies/HEAL/accept.txt` as written there.
- Pages use [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/reference/) Markdown: admonitions (`!!! note`), tables, and fenced code blocks with a language.

## Things you'll see in the files

- The front matter at the top of each page (title, description, dates, page ID) comes from the portal. Leave it as it is.
- `{#section-id}` after a heading fixes that section's link address. Keep it, so existing links keep working.
- Links in Markdown point to page files (`other-page.md`). Links inside HTML blocks use the page's web address (`../other-page/`), because MkDocs leaves HTML as it is.
- Screenshots are full addresses on docs.healsoftware.ai. To add a screenshot, attach it to your pull request description; the docs team adds it to the site.
