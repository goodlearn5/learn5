function e(e=``){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function t(e){if(!e)return``;if(e.type===`fill`||e.answerDisplay)return String(e.answerDisplay||e.answer||``);let t=Array.isArray(e.options)?e.options:[];return Array.isArray(e.answer)?e.answer.map(e=>{let n=Number(e),r=Number.isInteger(n)&&n>=0?String.fromCharCode(65+n):String(e);return t[n]===void 0?`(${r})`:`(${r}) ${t[n]}`}).join(`、`):typeof e.answer==`number`&&t[e.answer]!==void 0?`${String.fromCharCode(65+e.answer)}. ${t[e.answer]}`:String(e.answer??``)}function n(e=``,t=180){let n=String(e||``);if(n.length<=t)return n;let r=n.slice(0,t);if((r.match(/(?<!\\)\$/g)||[]).length%2==1){let e=n.indexOf(`$`,t);if(e!==-1&&e-t<=48)r=n.slice(0,e+1);else{let e=r.lastIndexOf(`$`);e>20&&(r=r.slice(0,e))}}return`${r.trim()}…`}function r(e,t,n){return typeof n==`function`?n(String(e||``)):t(String(e||``))}function i(i=[],{title:a=`學得快 — 考前高危錯題口袋小抄`,renderRichText:o=null,extraCss:s=``}={}){let c=(Array.isArray(i)?i:[]).slice(0,40),l=c.map((i,a)=>{let s=e(i.unitName||i.conceptTag||i.subjectId||`重點觀念`),c=r(n(i.question||``,220),e,o),l=i.type!==`fill`&&Array.isArray(i.options)&&i.options.length>0?`<div class="card-opts">${i.options.slice(0,5).map((t,i)=>`<span><strong>(${String.fromCharCode(65+i)})</strong> ${r(n(t,60),e,o)}</span>`).join(``)}</div>`:``,u=r(t(i),e,o),d=r(n(i.explanation||i.hint||`依核心公式與題意定義逐步推導。`,180),e,o);return`
      <div class="pocket-card">
        <div class="pocket-half pocket-front">
          <div class="card-tag">#${a+1} · ${s}</div>
          <div class="card-stem">${c}</div>
          ${l}
        </div>
        <div class="pocket-half pocket-back">
          <div class="card-ans">【正解】${u}</div>
          <div class="card-tip"><strong>解析：</strong>${d}</div>
        </div>
      </div>`}).join(`
`);return`<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8" />
<title>${e(a)}</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  * { box-sizing: border-box; }
  html, body {
    background: #ffffff;
    color: #0f172a;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body { font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif; color: #0f172a; margin: 0; }
  h1 {
    font-size: 14px;
    margin: 0 0 8px 0;
    padding-bottom: 5px;
    border-bottom: 2px solid #0f172a;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 6px;
  }
  h1 span.sub { font-size: 11px; font-weight: 600; color: #334155; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5mm; }
  .pocket-card {
    border: 1.5px solid #0f172a;
    display: flex;
    flex-direction: column;
    break-inside: avoid;
    page-break-inside: avoid;
    min-height: 82mm;
    background: #ffffff;
  }
  .pocket-half { padding: 3.5mm 4mm; font-size: 11.5px; line-height: 1.48; }
  .pocket-front { border-bottom: 1.5px dashed #0f172a; flex: 1; }
  .pocket-back { background: #ffffff; }
  .card-tag {
    font-weight: 800;
    color: #0f172a;
    font-size: 11px;
    margin-bottom: 4px;
    padding-bottom: 2px;
    border-bottom: 1px solid #475569;
  }
  .card-stem { font-weight: 700; font-size: 12px; word-break: break-word; color: #0f172a; }
  .card-opts { margin-top: 4px; display: flex; flex-direction: column; gap: 2px; font-size: 11px; color: #0f172a; }
  .card-ans { font-weight: 800; font-size: 12px; color: #0f172a; margin-bottom: 4px; word-break: break-word; }
  .card-tip { color: #0f172a; font-size: 11px; word-break: break-word; line-height: 1.45; }
  ${s}
</style>
</head>
<body>
  <h1><span>✂️ ${e(a)}</span><span class="sub">沿實線剪下，沿虛線對折成口袋卡（共 ${c.length} 張，每頁 4–6 張）</span></h1>
  <div class="grid">${l}</div>
</body>
</html>`}function a(e=``){return String(e||``).replace(/\$\$([\s\S]+?)\$\$/g,(e,t)=>`\\[${t}\\]`).replace(/(?<!\\)\$([^$\n]+?)\$/g,(e,t)=>`\\(${t}\\)`)}function o(e=``){return a(String(e??``)).replace(/\t/g,` `).replace(/\r?\n/g,`<br>`).trim()}function s(n=[]){let r=(Array.isArray(n)?n:[]).filter(e=>e&&e.question),i=[`#separator:tab`,`#html:true`,`#tags column:3`],a=r.map(n=>{let r=e(n.unitName||n.conceptTag||``),i=e(n.question||``),a=Array.isArray(n.options)?n.options.map((t,n)=>`${String.fromCharCode(65+n)}. ${e(t)}`).join(`<br>`):``,s=o(r?`<b>[${r}]</b><br>${i}${a?`<br><br>${a}`:``}`:`${i}${a?`<br><br>${a}`:``}`),c=e(t(n)),l=e(n.explanation||``);return`${s}\t${o(`<b>✅ 正解：${c}</b>${l?`<br><br>${l}`:``}`)}\t${o(String(n.subjectId||`studyhub`).replace(/\s+/g,`_`)+(n.errorTag?` err_${n.errorTag}`:``))}`});return`\uFEFF${i.concat(a).join(`
`)}\n`}export{s as buildAnkiTsvContent,i as buildPocketCheatSheetHtml};