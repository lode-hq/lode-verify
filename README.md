# Lode verify

Checks the integrations in your repository against [Lode](https://trylode.io)'s source-linked facts on every pull request: deprecated SDKs, installed versions a known issue affects, and platform plans an integration needs. Each finding links the Lode record and its source.

```yaml
name: Lode verify
on: [pull_request]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: lode-hq/lode-verify@v0.1.0
        with:
          fail-on: act   # optional; leave out to report only
```

| Input | Default | What it does |
| --- | --- | --- |
| `fail-on` | none (report only) | `act` fails the job on a deprecated SDK, an affected installed version or a needed plan; `any` on every finding; or a comma-separated list of codes. Empty: report only. |
| `since` | none | A date (YYYY-MM-DD): also note Lode facts that changed since then for this project's platforms. |
| `working-directory` | `.` | Folder to check. |

The result goes to the job log and the job summary. If Lode can't be reached, the job passes.

It reads `package.json`, `package-lock.json`, `requirements.txt`, `pyproject.toml` and platform config file names only, and sends Lode only package names on Lode's own list and platform codes. See [PERMISSIONS.md](PERMISSIONS.md). It needs Node 18 or later on the runner (GitHub-hosted runners have it), has no dependencies and downloads nothing.

The same check runs locally with `npx trylode verify`, and for Claude Code as a hook with `npx trylode setup --verify`. Lode is free for agents and developers: https://trylode.io/agents/
