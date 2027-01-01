'use strict';

// Builds a simple score for a pull request from three automated signals:
// test results (JUnit XML), line coverage change (two LCOV files) and new code scanning alerts.
// Usage: node scripts/pr-score.js  (reads the paths and numbers from environment variables)
// Writes the Markdown comment to the file named in SCORE_FILE (default reports/score.md).

const fs = require('node:fs');
const path = require('node:path');

function readIfExists(file) {
  return file && fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

function parseJunit(xml) {
  const tests = (xml.match(/<testcase\b/g) || []).length;
  const failed = (xml.match(/<failure\b/g) || []).length + (xml.match(/<error\b/g) || []).length;
  return { tests, failed, passed: Math.max(tests - failed, 0) };
}

function parseLcov(text) {
  let found = 0;
  let hit = 0;
  for (const line of text.split('\n')) {
    if (line.startsWith('LF:')) found += Number(line.slice(3)) || 0;
    if (line.startsWith('LH:')) hit += Number(line.slice(3)) || 0;
  }
  return found === 0 ? null : (hit / found) * 100;
}

function scoreTests(results, outcome) {
  if (results.tests === 0) return 0;
  return results.failed === 0 && outcome !== 'failure' ? 2 : 0;
}

function scoreCoverage(change) {
  if (change === null) return 0;
  if (change >= 0) return 2;
  if (change >= -2) return 1;
  return 0;
}

function scoreAlerts(newAlerts) {
  if (newAlerts === null) return 0;
  if (newAlerts === 0) return 2;
  if (newAlerts === 1) return 1;
  return 0;
}

function buildReport(env) {
  const results = parseJunit(readIfExists(env.JUNIT));
  const head = parseLcov(readIfExists(env.HEAD_LCOV));
  const base = parseLcov(readIfExists(env.BASE_LCOV));
  const change = head === null || base === null ? null : head - base;
  const newAlerts = env.NEW_ALERTS === undefined || env.NEW_ALERTS === '' ? null : Number(env.NEW_ALERTS);

  const parts = {
    tests: scoreTests(results, env.TESTS_OUTCOME),
    coverage: scoreCoverage(change),
    alerts: scoreAlerts(Number.isNaN(newAlerts) ? null : newAlerts),
  };
  const total = parts.tests + parts.coverage + parts.alerts;
  const fmt = (n) => (n === null ? 'n/a' : `${n.toFixed(2)} %`);
  const sign = change !== null && change > 0 ? '+' : '';

  const lines = [
    '<!-- velmora-pr-score -->',
    `## Automated score: ${total} / 6`,
    '',
    '| Signal | Value | Points |',
    '| --- | --- | ---: |',
    `| Tests | ${results.passed} passed, ${results.failed} failed of ${results.tests} | ${parts.tests} / 2 |`,
    `| Line coverage | ${fmt(base)} on main, ${fmt(head)} here (${change === null ? 'n/a' : sign + change.toFixed(2) + ' points'}) | ${parts.coverage} / 2 |`,
    `| New code scanning alerts | ${newAlerts === null || Number.isNaN(newAlerts) ? 'not available yet' : newAlerts} | ${parts.alerts} / 2 |`,
    '',
    'The score only points reviewers to risk. It approves nothing. Human reviewers also fill in the rubric in the pull request description.',
  ];
  return { total, parts, markdown: lines.join('\n') };
}

if (require.main === module) {
  const report = buildReport(process.env);
  const out = process.env.SCORE_FILE || path.join('reports', 'score.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, report.markdown + '\n');
  console.log(report.markdown);
}

module.exports = { parseJunit, parseLcov, scoreCoverage, scoreAlerts, buildReport };
