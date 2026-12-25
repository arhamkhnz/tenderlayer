<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

## Commit messages

Use short, imperative Conventional Commit subjects and the same format for squash PR titles. Keep unrelated changes separate. Never include secrets or private data.

## Changelogs and releases

- Follow the [changelog template](CONTRIBUTING.md#changelog-template). Add concise user-facing bullets to each affected app. Consolidate related changes and remove superseded notes before release. Skip internal changes and empty releases.
- Write short, plain-language sentences in the past tense. Start with a verb such as “Added”, “Improved”, “Fixed” or “Removed”. For example, “Fixed navigation and footer spacing on iPhones.” Leave out commit prefixes, code names and implementation details.
- Use `## Unreleased` in [Desktop](apps/desktop/CHANGELOG.md) and [Tracker](apps/extension/CHANGELOG.md). Include relevant prerelease changes when preparing a stable release.
- For requested version bumps, use [npm version](CONTRIBUTING.md#publishing-a-version) with the target workspace and `--no-git-tag-version`. Leave lifecycle scripts enabled so `preversion` finalizes pending notes. Review the package, root lockfile and changelog together.
- Keep release commits separate as `chore(desktop): bump version to <version>` or `chore(extension): bump version to <version>`. The [Desktop](.github/workflows/publish.yml) and [Tracker](.github/workflows/publish-extension.yml) workflows use the matching Markdown section for GitHub release notes. Tracker also requests Chrome Web Store submission.
- Group [website changes](apps/site/CHANGELOG.md) by UTC deployment date, newest first. The [site](.github/workflows/deploy-site.yml) needs no version bump.
- Validate the Markdown with `npm run changelog -- --check`. Commit subjects do not determine release notes.

The [manual release workflow](.github/workflows/manual-release.yml) accepts an optional `summary` above the Desktop notes. Reruns preserve existing draft notes. This command starts a real release from `main`:

```sh
gh workflow run manual-release.yml --ref main -f summary="This release makes it easier to review unpaid invoices."
```
