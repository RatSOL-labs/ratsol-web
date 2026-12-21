// Takes a snapshot of the example files the landing page quotes, from the public
// RatSOL-labs/ratsol-examples repository, and writes it to content/snapshot.json.
//
// Runs before every build (npm "prebuild"). If GitHub cannot be reached, the existing
// snapshot is kept and the build goes on, so a build never depends on the network.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "RatSOL-labs/ratsol-examples";
const BRANCH = "main";
const FILES = {
  contract: "src/Vault.sol",
  spec: "spec/Vault.spec",
  mutant: "src/mutants/VaultBuggy.sol",
};

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "content", "snapshot.json");

async function get(url, accept) {
  const res = await fetch(url, {
    headers: { "User-Agent": "ratsol-web-snapshot", Accept: accept },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

async function main() {
  // Pin every file to one commit, so the three files always come from the same tree.
  const commit = await (
    await get(`https://api.github.com/repos/${REPO}/commits/${BRANCH}`, "application/vnd.github+json")
  ).json();
  const sha = commit.sha;

  const files = {};
  for (const [key, path] of Object.entries(FILES)) {
    const res = await get(`https://raw.githubusercontent.com/${REPO}/${sha}/${path}`, "text/plain");
    files[key] = { path, text: await res.text() };
  }

  const snapshot = {
    repo: REPO,
    commit: sha,
    committedAt: commit.commit?.committer?.date ?? null,
    takenAt: new Date().toISOString(),
    files,
  };
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, JSON.stringify(snapshot, null, 2) + "\n");
  console.log(`snapshot: ${REPO}@${sha.slice(0, 7)} written to content/snapshot.json`);
}

main().catch(async (err) => {
  try {
    await readFile(out);
    console.warn(`snapshot: could not refresh (${err.message}); keeping the existing snapshot.`);
  } catch {
    console.error(`snapshot: could not fetch and no snapshot exists yet: ${err.message}`);
    process.exit(1);
  }
});
