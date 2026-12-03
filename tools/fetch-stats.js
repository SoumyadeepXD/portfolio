/*
 * Build-time snapshot generator for GitHub and LeetCode activity.
 * Requires Node 18+ (uses built-in fetch, zero external dependencies).
 * Usage: node tools/fetch-stats.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const USERNAME = 'SoumyadeepXD';
const OUT_PATH = path.resolve(__dirname, '..', 'data', 'stats.js');
const TIMEOUT_MS = 15000;

async function fetchJson(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText} from ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function buildYearDates(now = new Date()) {
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const start = new Date(todayUtc);
  start.setUTCDate(start.getUTCDate() - 364);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const dates = [];
  for (let d = new Date(start); d <= todayUtc; d.setUTCDate(d.getUTCDate() + 1)) {
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

async function fetchGitHubStats() {
  const headers = {
    'User-Agent': `${USERNAME}-portfolio-stats`,
    Accept: 'application/json'
  };

  const [contribData, userData] = await Promise.all([
    fetchJson(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, { headers }),
    fetchJson(`https://api.github.com/users/${USERNAME}`, {
      headers: { ...headers, Accept: 'application/vnd.github+json' }
    })
  ]);

  if (!contribData || !Array.isArray(contribData.contributions)) {
    throw new Error('Unexpected response shape from GitHub contributions API.');
  }
  if (!userData || typeof userData.public_repos !== 'number') {
    throw new Error('Unexpected response shape from GitHub user API.');
  }

  const days = contribData.contributions.slice(-371).map((item) => ({
    date: String(item.date),
    count: Number(item.count) || 0
  }));

  const total =
    contribData.total && typeof contribData.total.lastYear === 'number'
      ? contribData.total.lastYear
      : days.reduce((sum, d) => sum + d.count, 0);

  return {
    days,
    total,
    repos: userData.public_repos
  };
}

async function fetchLeetCodeStats() {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submissionCalendar
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const payload = await fetchJson('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
      Origin: 'https://leetcode.com',
      'User-Agent': 'Mozilla/5.0 (compatible; PortfolioStatsBot/1.0)'
    },
    body: JSON.stringify({
      query,
      variables: { username: USERNAME }
    })
  });

  const user = payload && payload.data && payload.data.matchedUser;
  if (!user) {
    throw new Error(`LeetCode user "${USERNAME}" not found or query blocked.`);
  }

  let calendar = user.submissionCalendar || {};
  if (typeof calendar === 'string') {
    calendar = JSON.parse(calendar || '{}');
  }

  const byDay = Object.create(null);
  for (const [ts, count] of Object.entries(calendar)) {
    const epochMs = Number(ts) * 1000;
    if (!Number.isFinite(epochMs)) continue;
    const dateStr = new Date(epochMs).toISOString().slice(0, 10);
    byDay[dateStr] = (byDay[dateStr] || 0) + (Number(count) || 0);
  }

  const days = buildYearDates().map((date) => ({
    date,
    count: byDay[date] || 0
  }));

  const acList =
    (user.submitStatsGlobal && Array.isArray(user.submitStatsGlobal.acSubmissionNum)
      ? user.submitStatsGlobal.acSubmissionNum
      : []);

  const getCount = (diff) => {
    const found = acList.find((item) => item.difficulty === diff);
    return found ? Number(found.count) || 0 : 0;
  };

  return {
    days,
    total: getCount('All'),
    easy: getCount('Easy'),
    medium: getCount('Medium'),
    hard: getCount('Hard')
  };
}

async function main() {
  try {
    const [github, leetcode] = await Promise.all([
      fetchGitHubStats(),
      fetchLeetCodeStats()
    ]);

    const snapshot = {
      generatedAt: new Date().toISOString(),
      github,
      leetcode
    };

    const output = [
      '/*',
      ' * Auto-generated snapshot of GitHub and LeetCode activity.',
      ' * Refresh locally with: node tools/fetch-stats.js',
      ' */',
      '',
      `window.STATS = ${JSON.stringify(snapshot)};`,
      ''
    ].join('\n');

    fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
    fs.writeFileSync(OUT_PATH, output, 'utf8');

    console.log(
      `Updated ${path.relative(process.cwd(), OUT_PATH)}: ` +
      `GitHub ${github.total} contributions (${github.repos} repos), ` +
      `LeetCode ${leetcode.total} solved (${leetcode.easy}E/${leetcode.medium}M/${leetcode.hard}H).`
    );
  } catch (err) {
    const detail = err.cause ? `${err.message} (${err.cause.message || err.cause})` : err.message;
    console.error(`[fetch-stats] Failed to refresh stats: ${detail}`);
    if (fs.existsSync(OUT_PATH)) {
      console.error('[fetch-stats] Kept existing data/stats.js unchanged.');
    } else {
      console.error('[fetch-stats] No previous data/stats.js found; nothing written.');
    }
    process.exitCode = 1;
  }
}

main();
