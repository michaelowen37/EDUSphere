// tools/session-check.mjs: what a new chat checks first about its own session (pass OF, at Mikey's answer to Q140 and his question of
// December 8, 2026, "Can you make it to where you start reading .claude/settings.json").
//
// Since pass OG the passes run in the Project's threads, which read .claude/settings.json no more than a chat did (the docs' "What
// threads pick up from your repositories"), and whose repository sits in /home/user rather than /home/claude, so the module link is
// worked out from where the repository is, and the fix line names the folder npm installs into.
//
// In plain terms: a chat inside the claude.ai Project does not read the project's .claude/settings.json (no hooks, no advisor, no env;
// the docs' "What threads pick up from your repositories", and a probe hook that never fired in pass OF), and the cache lifetimes Mikey
// sets come only from the session's cloud environment. So the chat's lead runs this once at its start: it prints the two cache-lifetime
// variables as the session has them (the main conversation's and the agents'), the session's effort, whether the module link every pass
// needs is there, and the two hooks of .claude/settings.json the lead runs by hand (the scoreboard at the start, the stop check before a
// delivery). It changes nothing.
//
// Run: node tools/session-check.mjs [--json]

import { existsSync, readFileSync, lstatSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { execSync } from 'node:child_process';

// The variables Claude Code reads for the two caches (code.claude.com's prompt caching page, read December 8, 2026).
export const CACHE_VARIABLES = ['CLAUDE_CODE_PROMPT_CACHE_TTL', 'CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL'];
// The module link NEW-CHAT asks for in every new container (check.sh's render smoke test needs React DOM through it): the folder
// node_modules beside the repository's own folder (/home/claude/node_modules in the old chats, /home/user/node_modules in a thread).
export const MODULE_LINK = resolve(fileURLToPath(new URL('..', import.meta.url)), '..', 'node_modules');
// The packages check.sh's steps load from npm's global folder (pass OG: a thread's container had no sharp, the picture library four
// browser steps load, and check.sh's first full run there failed five steps on it and on a path written for the old chat's machine).
export const GLOBAL_MODULES = ['react', 'react-dom', 'playwright', 'sharp'];

// Reads the session's facts from an environment and a settings file's text, taken as arguments so a later test can hand in made ones (none does yet;
// the short final read of pass OF found none, and the tool is run by hand at a new chat's start, NEW-CHAT step 4).
export function sessionFacts(env = process.env, settingsText = null, linkThere = null, missingGlobals = []) {
  const cache = Object.fromEntries(CACHE_VARIABLES.map((k) => [k, env[k] || null]));
  let hooks = [];
  try { const s = JSON.parse(settingsText || '{}'); hooks = Object.entries(s.hooks || {}).flatMap(([event, list]) => (list || []).flatMap((h) => (h.hooks || []).map((x) => ({ event, command: String(x.command || '').replace(/"\$CLAUDE_PROJECT_DIR"\//g, '') })))); } catch { hooks = []; }
  let advisor = null;
  try { advisor = JSON.parse(settingsText || '{}').advisorModel || null; } catch { advisor = null; }
  return { cache, effort: env.CLAUDE_EFFORT || null, link: linkThere, hooks, advisor, missingGlobals };
}

// The lines the lead reads and copies into its first reply.
export function sessionLines(f) {
  const out = [];
  for (const k of CACHE_VARIABLES) out.push(`${k}: ${f.cache[k] ? f.cache[k] : 'not set in this session'}`);
  out.push(`effort: ${f.effort || 'not given'}`);
  out.push(`module link ${MODULE_LINK}: ${f.link ? 'there' : `missing (npm install -g react@19.2.8 react-dom@19.2.8, the React index.html bundles, then ln -sfn "$(npm root -g)" ${MODULE_LINK})`}`);
  out.push(`npm's global packages: ${(f.missingGlobals || []).length ? `missing ${f.missingGlobals.join(', ')} (npm install -g ${f.missingGlobals.map((m) => (m.startsWith('react') ? `${m}@19.2.8` : m)).join(' ')})` : `${GLOBAL_MODULES.join(', ')} there`}`);
  if (f.advisor) out.push(`.claude/settings.json names advisor "${f.advisor}", which a chat or a thread in the Project does not read (no advisor tool here)`);
  for (const h of f.hooks) out.push(`run by hand (${h.event} hook): ${h.command}`);
  return out;
}

if (process.argv[1] && process.argv[1].endsWith('session-check.mjs')) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const settingsPath = root + '.claude/settings.json';
  const settingsText = existsSync(settingsPath) ? readFileSync(settingsPath, 'utf8') : null;
  let linkThere = false; try { linkThere = lstatSync(MODULE_LINK).isSymbolicLink() && existsSync(MODULE_LINK); } catch { linkThere = false; }
  let G = ''; try { G = execSync('npm root -g').toString().trim(); } catch { G = ''; }
  const missing = GLOBAL_MODULES.filter((m) => !G || !existsSync(`${G}/${m}`));
  const facts = sessionFacts(process.env, settingsText, linkThere, missing);
  console.log(process.argv.includes('--json') ? JSON.stringify(facts, null, 1) : sessionLines(facts).join('\n'));
}
