import { readFile, mkdir, writeFile, rename, rm, cp } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { loadDataset, projectRoot } from '../lib/data.mjs';
import { renderSite } from '../lib/render.mjs';
import { periodsFor } from '../lib/catalog.mjs';

const sha256 = contents => createHash('sha256').update(contents).digest('hex');

async function writeOutput(file, contents) {
  await mkdir(path.dirname(file), { recursive:true });
  const temporary = `${file}.${process.pid}.tmp`;
  try { await writeFile(temporary, contents, 'utf8'); await rename(temporary, file); }
  finally { await rm(temporary, { force:true }); }
}

export async function build({ root = projectRoot, dataRoot = root, output = path.join(root, 'dist/index.html') } = {}) {
  const data = await loadDataset(dataRoot);
  const [css, ...scripts] = await Promise.all(['src/styles.css', 'lib/catalog.mjs', 'lib/valuation.mjs', 'src/preferences.js', 'src/ui.js', 'src/analytics.js', 'src/valuation.js', 'src/app.js'].map(file => readFile(path.join(root,file),'utf8')));
  const javascript = `(() => {\n'use strict';\n${scripts.join('\n').replace(/^export /gm,'')}\n})();`;
  if (/<\/script/i.test(javascript) || /<\/style/i.test(css)) throw new Error('An application asset terminates its inline HTML container');
  const directory = path.dirname(output);
  const companies = await Promise.all(data.companies.map(async ({ id, name, ticker }) => {
    const reports = data.reports.filter(report => report.company.id === id);
    if (!reports.length) return { id, name, ticker, latest_period: null, data_path: null };
    const bundle = { company_id: id, reports, translations: {}, valuations: {} };
    for (const report of reports) {
      const key = `${report.report_id}@${report.revision}`;
      if (data.translations[key]) bundle.translations[key] = data.translations[key];
      if (data.valuations[key]) bundle.valuations[key] = data.valuations[key];
    }
    const body = JSON.stringify(bundle);
    const file = `report-data/${encodeURIComponent(id)}.json`;
    await writeOutput(path.join(directory, file), body);
    return { id, name, ticker, latest_period: periodsFor(reports, id)[0].period, data_path: `./${file}?v=${sha256(body).slice(0, 16)}` };
  }));
  const { schema_version, mode, as_of, announcements, requests } = data;
  const html = renderSite({ schema_version, mode, as_of, announcements, requests, companies }, css, javascript, { offline: false });
  await writeOutput(path.join(directory, 'offline.html'), renderSite(data, css, javascript));
  const noticeFolder = path.join(directory, 'site-notices');
  await cp(path.join(root, 'config/site-notices'), noticeFolder, { recursive: true });
  const historyFile = path.join(noticeFolder, 'updates.json');
  const history = JSON.parse(await readFile(historyFile, 'utf8'));
  const archive = announcements.map(({ id, date, en, zh }) => ({
    id, date, category: 'feature', notify: false,
    en: { title: en.title, summary: en.text },
    zh: { title: zh.title, summary: zh.text },
  }));
  await writeOutput(historyFile, JSON.stringify({ ...history, entries: [...history.entries, ...archive] }, null, 2));
  await writeOutput(output, html);
  return {output,bytes:Buffer.byteLength(html),sha256:sha256(html),reports:data.reports.length};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { console.log(JSON.stringify(await build())); }
  catch(error) { console.error(error.message); process.exitCode=1; }
}
