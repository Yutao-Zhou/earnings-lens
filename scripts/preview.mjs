import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { projectRoot } from '../lib/data.mjs';
const port=Number(process.env.PORT ?? 4173);
const server=createServer(async(request,response)=>{
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = pathname === '/' ? '/index.html' : pathname;
  const isJson = /^\/report-data\/[A-Za-z0-9_-]+\.json$/.test(file);
  if (!isJson && !['/index.html', '/offline.html'].includes(file)) { response.writeHead(404).end('Not found'); return; }
  try {
    const contents = await readFile(path.join(projectRoot, 'dist', file));
    response.writeHead(200, { 'Content-Type': `${isJson ? 'application/json' : 'text/html'}; charset=utf-8`, 'Cache-Control':'no-store' }).end(contents);
  } catch {
    response.writeHead(isJson ? 404 : 503).end(isJson ? 'Company data not found.' : 'Run npm run build first.');
  }
});
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
