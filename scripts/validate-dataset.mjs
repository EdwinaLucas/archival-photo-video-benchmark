#!/usr/bin/env node
/**
 * Validates archival-portrait-motion-taxonomy.csv and evaluation-rubric.json,
 * and computes summary coverage statistics across historical eras & duration targets.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

export function loadBenchmark(rootDir = ROOT) {
  const csvPath = path.join(rootDir, 'data', 'archival-portrait-motion-taxonomy.csv');
  const rubricPath = path.join(rootDir, 'data', 'evaluation-rubric.json');
  const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/);
  const headers = parseCsvLine(lines[0]);
  const rows = lines.slice(1).map((line) => {
    const cols = parseCsvLine(line);
    const obj = {};
    headers.forEach((h, i) => { obj[h] = cols[i] ?? ''; });
    return obj;
  });
  const rubric = JSON.parse(fs.readFileSync(rubricPath, 'utf8'));
  return { headers, rows, rubric };
}

export function validateBenchmark(rootDir = ROOT) {
  const { headers, rows, rubric } = loadBenchmark(rootDir);
  const errors = [];
  const ids = new Set();
  for (const r of rows) {
    if (!/^AP-\d{3}$/.test(r.case_id)) errors.push(`Invalid case_id: ${r.case_id}`);
    if (ids.has(r.case_id)) errors.push(`Duplicate case_id: ${r.case_id}`);
    ids.add(r.case_id);
    if (!r.prompt_template || r.prompt_template.length < 40) errors.push(`Short prompt in ${r.case_id}`);
    const sec = Number(r.target_duration_sec);
    if (!Number.isFinite(sec) || sec < 3 || sec > 15) errors.push(`Invalid duration in ${r.case_id}`);
  }
  if (!Array.isArray(rubric.rubric_axes) || rubric.rubric_axes.length !== 6) {
    errors.push('Rubric must define exactly 6 evaluation axes');
  }
  return {
    ok: errors.length === 0,
    caseCount: rows.length,
    columnCount: headers.length,
    rubricAxes: rubric.rubric_axes.length,
    errors,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const report = validateBenchmark();
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}
