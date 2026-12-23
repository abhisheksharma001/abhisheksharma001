// Runs daily in GitHub Actions. Reads public GitHub data, writes data.json, the SVGs and the numbers in README.md.
import { readFile, writeFile } from "node:fs/promises";
import { skyline, wall, byRepo } from "./skyline.mjs";

const ME = "abhisheksharma001";
const NOT_COUNTED = new Set([ME, "ellavox-ai"]); // my own repos and my employer's
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is not set");

async function gql(query, variables) {
  const r = await fetch("https://api.github.com/graphql", {
    method: "POST", headers: { authorization: `bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify({ query, variables }),
  });
  const j = await r.json();
  if (!r.ok || j.errors) throw new Error(`GitHub API ${r.status}: ${JSON.stringify(j.errors ?? j)}`);
  return j.data;
}

const cal = (await gql(`query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`, { u: ME }))
  .user.contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap((w) => w.contributionDays.map((d) => [d.date, d.contributionCount]));

const prs = [];
for (let after = null; ;) {
  const { search } = await gql(`query($q:String!,$after:String){search(type:ISSUE,first:100,query:$q,after:$after){pageInfo{hasNextPage endCursor}nodes{... on PullRequest{number title url mergedAt repository{nameWithOwner owner{login}}}}}}`,
    { q: `is:pr is:merged is:public author:${ME} -user:${ME}`, after });
  for (const p of search.nodes) if (!NOT_COUNTED.has(p.repository.owner.login)) prs.push({ repo: p.repository.nameWithOwner, n: p.number, title: p.title, url: p.url, date: p.mergedAt.slice(0, 10) });
  if (!search.pageInfo.hasNextPage) break;
  after = search.pageInfo.endCursor;
}
prs.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.n - a.n));
if (!days.length || !prs.length) throw new Error("Empty data, keeping the old files");

const total = days.reduce((a, d) => a + d[1], 0);
await writeFile("data.json", JSON.stringify({ total, days, prs }) + "\n");
for (const t of ["day", "night"]) {
  await writeFile(`assets/skyline-${t}.svg`, skyline(days, t));
  await writeFile(`assets/wall-${t}.svg`, wall(prs, t));
}
const rows = byRepo(prs);
const fill = { YEAR: total.toLocaleString("en-US"), PRS: String(prs.length), REPOS: String(rows.length),
  LINKS: rows.map(([r]) => `[${r}](https://github.com/${r}/pulls?q=is%3Apr+is%3Amerged+author%3A${ME})`).join(", ") };
let md = await readFile("README.md", "utf8");
for (const [k, v] of Object.entries(fill)) md = md.replace(new RegExp(`(<!--${k}-->)[\\s\\S]*?(<!--/${k}-->)`, "g"), `$1${v}$2`);
await writeFile("README.md", md);
console.log(`${total} contributions, ${prs.length} merged PRs in ${rows.length} repos`);
