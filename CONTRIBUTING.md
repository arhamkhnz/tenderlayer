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

Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and describe what changed in a few words.

```text
fix(desktop): keep invoice filters when switching tabs
fix(site): expand release notes when following changelog links
docs: explain how to restore a backup
```

Keep unrelated changes in separate commits. If you squash commits, use the same format for the pull request title.

## Changelog template

For a change users will notice, add one short, plain-text bullet to each affected app. Combine related fixes and skip internal work.

Write one short sentence in the past tense about what changed for users. Start with a verb such as “Added”, “Improved”, “Fixed” or “Removed”. For example, “Added CSV export for bid submissions.” Leave out commit prefixes and implementation details.

In [Desktop](apps/desktop/CHANGELOG.md) or [Tracker](apps/extension/CHANGELOG.md), reuse the existing `Unreleased` section.

```md
## Unreleased

### Fixed

- Fixed invoice filters resetting when you switched tabs.
```

For the [website](apps/site/CHANGELOG.md), use the deployment date in UTC. Add to an existing date or put the newest date first.

```md
## 2026-12-25

### Improved

- Improved download links by showing the installer size.
```

Use only the categories you need from `Added`, `Improved`, `Fixed`, `Performance`, `Removed` and `Security`. Keep each bullet on one line.

### Publishing a version

From the repository root, run only the command for the app you are releasing. These examples advance the current Desktop alpha and create a Tracker patch release.

```sh
npm version prerelease --workspace=@tenderlayer/desktop --no-git-tag-version
npm version patch --workspace=@tenderlayer/extension --no-git-tag-version
```

The shared `preversion` hook moves pending notes under the new version, adds the UTC date and GitHub release link, and leaves a fresh `## Unreleased` heading. For example, a Desktop release might produce the following section.

```md
## [0.1.0-alpha.23] - 2026-12-25

### Fixed

- Fixed invoice filters resetting when you switched tabs.

[0.1.0-alpha.23]: https://github.com/arhamkhnz/tenderlayer/releases/tag/v0.1.0-alpha.23
```

If there are no pending bullets, the changelog stays unchanged. GitHub gets a version-only note and the website omits that release. Review the workspace package, root lockfile and any changelog changes together before committing. Pushing the bump to `main` triggers publication.

Run `npm run changelog -- --check` to validate all three files. Preview a section offline with `npm run changelog -- desktop Unreleased`, `npm run changelog -- extension Unreleased` or `npm run changelog -- site 2026-12-25`. To preview pending notes on the local site, run `CHANGELOG_PREVIEW=1 npm run dev --workspace=tenderlayer-site` and open [the changelog](http://localhost:3000/changelog). Restart after editing Markdown.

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
