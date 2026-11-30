export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}
export function serializeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
export function renderSite(data, css, javascript, { offline = true } = {}) {
  const first = data.reports?.find(report => report.company.id === data.companies[0]?.id);
  const notice = data.mode === 'demo' ? 'Demo workspace · all companies and financial data are fictional.' : 'A saved research snapshot · see each report for its information cutoff.';
  const firstSummary = first ? data.translations?.[`${first.report_id}@${first.revision}`]?.en?.summary : null;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Earnings Lens: source-backed quarterly business analysis in English and Chinese.">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'${offline ? '' : " 'self'"} https://yutaozhou.com/js/site-analytics.js https://cloud.umami.is/script.js; style-src 'unsafe-inline'${offline ? '' : " 'self'"}; img-src data:; connect-src ${offline ? '' : "'self' "}https://gateway.umami.is; font-src 'none'; object-src 'none'; base-uri 'none'; form-action ${data.requests?.endpoint?'https://formsubmit.co':"'none'"}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231a3540'/%3E%3Ctext x='9' y='24' fill='%23fff' font-size='23' font-family='serif'%3EE%3C/text%3E%3C/svg%3E">
<title>Earnings Lens · Quarterly Research</title>
<script>(()=>{let t='auto';try{t=localStorage.getItem('earnings-lens.theme')||t;}catch{}const h=new Date().getHours();document.documentElement.dataset.theme=['light','dark'].includes(t)?t:(h>=19||h<7?'dark':'light');})();</script>
<style>${css}</style>
${offline ? '' : '<script type="module" src="./site-notices/widget.js" data-yz-notices="earnings-lens"></script>'}
</head>
<body>
<a href="#workspace" class="skip-link" data-en="Skip to report" data-zh="跳到财报内容">Skip to report</a>
<div class="shell">
 <aside class="sidebar" aria-label="Watchlist">
  <a class="brand" href="#"><span class="brand-mark" aria-hidden="true">E<span>·</span></span><span>EARNINGS LENS<small data-en="QUARTERLY RESEARCH" data-zh="财报透镜 / 季度研究">QUARTERLY RESEARCH</small></span></a>
  <div class="sidebar-heading"><span data-en="WATCHLIST" data-zh="我的关注">WATCHLIST</span><span id="company-count">${data.companies.length}</span></div>
  <label class="search"><input id="company-search" type="search" placeholder="Search company or ticker" aria-label="Search company or ticker" autocomplete="off"></label>
  <div id="coverage-request"></div>
  <nav id="company-list" aria-label="Companies">${data.companies.map(company => `<button type="button" class="company-button" data-company="${escapeHtml(company.id)}"><span>${escapeHtml(company.name)}</span><small>${escapeHtml(company.ticker)}</small></button>`).join('')}</nav>
  ${offline ? '<div class="sidebar-footer"><span class="status-dot" aria-hidden="true"></span><span data-en="Data, analysis and evidence are saved in this page." data-zh="数据、分析与依据随页面保存。">Data, analysis and evidence are saved in this page.</span></div>' : ''}
 </aside>
 <div class="main-shell">
  <header class="topbar"><span data-en="Company research / Earnings archive" data-zh="公司研究 / 财报档案">Company research / Earnings archive</span><div id="site-controls"></div></header>
  ${offline ? '<div id="announcements"></div>' : '<div data-yz-notice-anchor></div>'}
  <div class="notice" id="dataset-notice">${escapeHtml(notice)}</div>
  <main id="workspace" tabindex="-1"><div class="empty-state"><h1>${escapeHtml(first?.company.name ?? 'Earnings archive')}</h1><p>${escapeHtml(firstSummary ?? 'Choose a company from the watchlist to view its analysis.')}</p></div><noscript><p>Enable JavaScript to switch companies and inspect evidence.</p></noscript></main>
  <footer class="site-footer" id="yz-site-policy">
    <p data-en="© 2026 Yutao Zhou. Rights in third-party materials remain with their owners." data-zh="© 2026 Yutao Zhou。第三方材料的权利归各自权利人所有。">© 2026 Yutao Zhou. Rights in third-party materials remain with their owners.</p>
    <p data-en="AI-assisted earnings research for information and education only. It is not investment advice. Verify details with primary sources." data-zh="AI 辅助财报分析仅供参考和学习，不构成投资建议。请通过一手资料核验信息。">AI-assisted earnings research for information and education only. It is not investment advice. Verify details with primary sources.</p>
    <div class="yz-links"><a href="https://yutaozhou.com/privacy.html" data-en="Privacy &amp; data use" data-zh="隐私与数据使用">Privacy &amp; data use</a> · <a href="https://yutaozhou.com/analytics-settings.html" data-en="Analytics preferences" data-zh="访问统计设置">Analytics preferences</a>${offline ? '' : ' · <a href="./offline.html" download="earnings-lens-offline.html" data-en="Download offline edition" data-zh="下载离线版">Download offline edition</a>'}</div>
  </footer>
 </div>
</div>
<script type="application/json" id="earnings-data">${serializeJson(data)}</script>
<script>${javascript}</script>
</body>
</html>\n`;
}
