// Regenerates data.json with public GitHub stats for the site.
// Usage: GITHUB_TOKEN=... node scripts/update-stats.mjs
import { writeFileSync } from 'node:fs';

const LOGIN = 'EL4CTEO';
const token = process.env.GITHUB_TOKEN;
if (!token) { console.error('GITHUB_TOKEN is missing'); process.exit(1); }

const query = `query($login: String!) { user(login: $login) {
  createdAt followers { totalCount } following { totalCount }
  repositories(ownerAffiliations: OWNER, privacy: PUBLIC, first: 100) { totalCount nodes { name licenseInfo { spdxId } stargazerCount forkCount isFork primaryLanguage { name } } }
  pullRequests { totalCount } issues { totalCount }
  contributionsCollection {
    totalCommitContributions totalPullRequestContributions totalIssueContributions
    totalPullRequestReviewContributions totalRepositoryContributions
    contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
  } } }`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'site-stats' },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
});
const json = await res.json();
if (!res.ok || json.errors) { console.error(JSON.stringify(json.errors || json)); process.exit(1); }

const u = json.data.user;
const cc = u.contributionsCollection;
const days = cc.contributionCalendar.weeks.flatMap(w => w.contributionDays).map(d => [d.date, d.contributionCount]);

let longest = 0, run = 0;
for (const [, c] of days) { run = c > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
let current = 0;
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i][1] > 0) current++;
  else if (i === days.length - 1) continue; // today without contributions doesn't break the streak
  else break;
}
const best = days.reduce((b, d) => (d[1] > b[1] ? d : b), days[0]);

const own = u.repositories.nodes.filter(n => !n.isFork);
const langCount = {};
for (const r of own) if (r.primaryLanguage) langCount[r.primaryLanguage.name] = (langCount[r.primaryLanguage.name] || 0) + 1;

const out = {
  updated: new Date().toISOString(),
  created: u.createdAt,
  followers: u.followers.totalCount,
  following: u.following.totalCount,
  publicRepos: u.repositories.totalCount,
  projectInfo: Object.fromEntries(own.map(r => [r.name, { forks: r.forkCount, license: r.licenseInfo?.spdxId }])),
  projectStars: Object.fromEntries(own.map(r => [r.name, r.stargazerCount])),
  stars: own.reduce((s, r) => s + r.stargazerCount, 0),
  forks: own.reduce((s, r) => s + r.forkCount, 0),
  prs: u.pullRequests.totalCount,
  issues: u.issues.totalCount,
  year: {
    total: cc.contributionCalendar.totalContributions,
    commits: cc.totalCommitContributions,
    prs: cc.totalPullRequestContributions,
    issues: cc.totalIssueContributions,
    reviews: cc.totalPullRequestReviewContributions,
    repos: cc.totalRepositoryContributions,
  },
  streak: { current, longest },
  best: { date: best[0], count: best[1] },
  langs: Object.entries(langCount).sort((a, b) => b[1] - a[1]),
  days,
};
writeFileSync(new URL('../data.json', import.meta.url), JSON.stringify(out) + '\n');
console.log(`data.json: ${out.year.total} contributions, ${out.stars} stars, ${out.followers} followers`);
