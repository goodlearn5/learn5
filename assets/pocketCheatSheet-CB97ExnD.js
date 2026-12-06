function e(e=``){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function t(e){return e?e.type===`fill`||e.answerDisplay?String(e.answerDisplay||e.answer||``):Array.isArray(e.options)&&typeof e.answer==`number`&&e.options[e.answer]!==void 0?`${String.fromCharCode(65+e.answer)}. ${e.options[e.answer]}`:String(e.answer??``):``}function n(n=[],{title:r=`學得快 — 考前高危錯題口袋小抄`}={}){let i=(Array.isArray(n)?n:[]).slice(0,40),a=i.map((n,r)=>{let i=e(n.unitName||n.conceptTag||n.subjectId||`重點觀念`),a=e(String(n.question||``).slice(0,140)),o=e(t(n)),s=e(String(n.explanation||n.hint||`依核心公式與題意定義逐步推導。`).slice(0,120));return`
      <div class="pocket-card">
        <div class="pocket-half pocket-front">
          <div class="card-tag">#${r+1} · ${i}</div>
          <div class="card-stem">${a}</div>
        </div>
        <div class="pocket-half pocket-back">
          <div class="card-ans">✅ ${o}</div>
          <div class="card-tip">💡 ${s}</div>
        </div>
      </div>`}).join(`
`);return`<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8" />
<title>${e(r)}</title>
<style>
  @page { size: A4; margin: 10mm; }
  body { font-family: "Noto Sans TC", system-ui, sans-serif; color: #0f172a; margin: 0; }
  h1 { font-size: 14px; margin: 0 0 8px 0; display: flex; justify-content: space-between; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6mm; }
  .pocket-card {
    border: 1.5px dashed #475569;
    border-radius: 6px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    break-inside: avoid;
    page-break-inside: avoid;
    min-height: 52mm;
    background: #fff;
  }
  .pocket-half { padding: 3mm; font-size: 10.5px; line-height: 1.45; }
  .pocket-front { border-right: 1px dotted #94a3b8; }
  .card-tag { font-weight: 800; color: #4338ca; font-size: 9.5px; margin-bottom: 3px; }
  .card-stem { font-weight: 600; word-break: break-word; }
  .card-ans { font-weight: 800; color: #047857; margin-bottom: 4px; word-break: break-word; }
  .card-tip { color: #334155; font-size: 9.5px; word-break: break-word; }
</style>
</head>
<body>
  <h1><span>✂️ ${e(r)}</span><span>沿虛線剪下，沿點線對折成口袋卡（共 ${i.length} 張）</span></h1>
  <div class="grid">${a}</div>
</body>
</html>`}function r(e=``){return String(e??``).replace(/\t/g,` `).replace(/\r?\n/g,`<br>`).trim()}function i(n=[]){let i=(Array.isArray(n)?n:[]).filter(e=>e&&e.question),a=[`#separator:tab`,`#html:true`,`#tags column:3`],o=i.map(n=>{let i=e(n.unitName||n.conceptTag||``),a=e(n.question||``),o=Array.isArray(n.options)?n.options.map((t,n)=>`${String.fromCharCode(65+n)}. ${e(t)}`).join(`<br>`):``,s=r(i?`<b>[${i}]</b><br>${a}${o?`<br><br>${o}`:``}`:`${a}${o?`<br><br>${o}`:``}`),c=e(t(n)),l=e(n.explanation||``);return`${s}\t${r(`<b>✅ 正解：${c}</b>${l?`<br><br>${l}`:``}`)}\t${r(String(n.subjectId||`studyhub`).replace(/\s+/g,`_`)+(n.errorTag?` err_${n.errorTag}`:``))}`});return`\uFEFF${a.concat(o).join(`
`)}\n`}export{i as buildAnkiTsvContent,n as buildPocketCheatSheetHtml};