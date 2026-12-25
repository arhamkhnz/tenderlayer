<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

## Commit messages

Desktop release notes and the website changelog use commit subjects directly. Write a short, imperative Conventional Commit subject that describes the outcome. Include the affected feature or dependency and enough detail to understand the change without reading the diff. For squash merges, use the same format for the pull request title.

- Use `feat` for new features, `fix` for fixes, `perf` for performance and `refactor` or `style` for improvements. For example, `fix(desktop): preserve unpaid invoices when restoring a backup`.
- App scopes are optional. The [changelog generator](scripts/changelog.mjs) uses changed paths under `apps/desktop`, `apps/extension` and `apps/site`. A change touching multiple apps appears in each app's history. Keep independent changes separate and write shared subjects that make sense in every affected app.
- The [git-cliff rules](cliff.toml) classify `chore`, `build`, `ci`, `test`, `docs` and the scopes `deps`, `ci` and `docs` as maintenance. The website collapses these under Developer updates. For example, `chore(deps): update Electron to 45.8.2`.
- To override the default category, put `Changelog: developer` on its own line in the commit body. Use `Changelog: skip` to omit the entry from generated notes.
- Keep version bumps separate as `chore(desktop): bump version to <version>` or `chore(extension): bump version to <version>`. The [Tracker workflow](.github/workflows/publish-extension.yml) tags extension bumps, publishes GitHub releases and starts Chrome Web Store submission. It requests a separate website refresh for the changelog. The [site workflow](.github/workflows/deploy-site.yml) tags successful deployments automatically. The website needs no version bump.
- Avoid vague subjects such as `fix bugs` or `update stuff`. Keep implementation details in the commit body. Never include secrets or private data.

## Desktop releases

The [publish workflow](.github/workflows/publish.yml) runs the [release notes script](apps/desktop/scripts/release-notes.mjs) for changes under `apps/desktop`. It skips merges and version bumps. Regular releases include changes previously shipped only in prereleases.

The [manual release workflow](.github/workflows/manual-release.yml) accepts an optional `summary` above the generated notes. Reruns preserve existing draft notes. This command starts a real release from `main`:

```sh
gh workflow run manual-release.yml --ref main -f summary="This release makes it easier to review unpaid invoices."
```
