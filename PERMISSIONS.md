# Lode verify Action: permissions

| | |
| --- | --- |
| Reads | In the working folder only: `package.json`, `package-lock.json`, `requirements.txt`, `pyproject.toml` (each at most 1 MB, plain files, never through links) and whether known platform config files exist (for example `vercel.json`, `netlify.toml`). |
| Sends to Lode | `POST https://trylode.io/v1/gate?log=0`: the names of packages on Lode's own list (`lib/gate-packages.json`) with their system (npm or pypi), the platform codes found, and `log: false`; the first request also carries one run code, `ci`. Up to 10 packages a request. If a platform was found, `GET https://trylode.io/api/changes.json`. |
| Lode keeps | Only a count of the run: the date and the code `ci`. Nothing from the repository. |
| Writes | The job log and the job summary. No files in the repository, no comments, no checks. |
| Tokens and secrets | None. It needs no token and reads no secrets; `permissions: contents: read` is enough. |
| Network | trylode.io only. Nothing is downloaded at run time. |
| Exit code | 1 only when a finding has a code `fail-on` lists; 2 for an unknown `fail-on` code; 0 otherwise, including when Lode can't be reached. |
