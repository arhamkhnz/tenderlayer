# Contributing to TenderLayer

What would make TenderLayer more useful to your team? We’d love to hear from you.

## Share an idea or report a bug

Check the [open issues](https://github.com/arhamkhnz/tenderlayer/issues) first. If someone has already raised the same problem, add your experience there. Otherwise, [open a new issue](https://github.com/arhamkhnz/tenderlayer/issues/new).

For a feature request, describe what you’re trying to do, how you do it today and what would make it easier.

For a bug report, include the following details.

- Your operating system and TenderLayer version, or your browser and the page URL for website issues.
- The steps we can follow to reproduce the problem.
- What you expected and what happened instead.

Issues are public. Remove sensitive information from screenshots and logs before sharing them. Never upload your database or backups.

## Run the project locally

Use Node.js 24.11.0 or later and npm 11.16.0. Fork the repository, clone your fork and run `npm ci` from the repository root.

| To work on       | Run                   | Guide                                         |
| ---------------- | --------------------- | --------------------------------------------- |
| Desktop app      | `npm run dev:desktop` | [Desktop development](apps/desktop/README.md) |
| Website and docs | `npm run dev:site`    | [Website development](apps/site/README.md)    |

The website runs at [localhost:3000](http://localhost:3000). The first run needs internet access to fetch release details from GitHub.

## Write clear commits

We use commit subjects in the desktop release notes and website changelog. Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and describe what changed in a few words.

```text
fix(desktop): keep invoice filters when switching tabs
fix(site): expand release notes when following changelog links
docs: explain how to restore a backup
```

Keep unrelated changes in separate commits. If you squash commits, use the same format for the pull request title.

## Open a pull request

If you’re unsure where to start, feel free to [discuss your idea in an issue](https://github.com/arhamkhnz/tenderlayer/issues/new).

Keep the pull request focused on one change. Link the issue if there is one, explain what changed and describe how you checked it. For visual changes, include a screenshot using test data.

You can run the same checks as [GitHub Actions](.github/workflows/checks.yml) from the repository root.

```sh
npm run format:check
npm run lint
npm run check-types
npm run build
```
