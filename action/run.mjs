// Lode verify as a GitHub Action (LOD-288). Runs the copied verify.mjs check in the job's working folder and writes
// its plain-text result to the log and the job summary. Inputs come only through the environment (never interpolated
// into a shell line). Exit code: 1 only when a finding has a code fail-on lists; 2 for an unknown code; Lode being
// unreachable never fails the job. No dependencies; nothing is downloaded at run time.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { verify, parseFailOn, failing, format, runCode, CODES } from '../lib/verify.mjs';

export async function run({ env = process.env, cwd = process.cwd(), fetchImpl } = {}) {
  const raw = String(env.INPUT_FAIL_ON ?? '').trim();
  const failOn = parseFailOn(raw || undefined);
  if (failOn.error) return { code: 2, text: `Unknown fail-on code "${String(failOn.error).slice(0, 40)}". Use act, any or codes from: ${CODES.join(', ')}` };
  const since = String(env.INPUT_SINCE ?? '').trim();
  const res = await verify(cwd, { since: /^\d{4}-\d{2}-\d{2}$/.test(since) ? since : undefined, run: runCode(env), ...(fetchImpl ? { fetchImpl } : {}) });
  return { code: failing(res, failOn).length ? 1 : 0, text: format(res, failOn) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { code, text } = await run();
  console.log(text);
  const summary = process.env.GITHUB_STEP_SUMMARY;
  if (summary) { try { fs.appendFileSync(summary, `### Lode verify\n\n\`\`\`text\n${text.replace(/```/g, "'''")}\n\`\`\`\n`); } catch { /* the log still has it */ } }
  process.exit(code);
}
