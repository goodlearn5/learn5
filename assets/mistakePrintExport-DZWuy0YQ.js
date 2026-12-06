function e(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function t(e){if(!e||typeof e!=`object`)return`請參閱詳解`;if(e.type===`fill`)return String(e.answerDisplay??e.answer??`請參閱詳解`);let t=Array.isArray(e.options)?e.options:[];if(Array.isArray(e.answer))return e.answer.map(e=>`(${String.fromCharCode(65+Number(e))})${t[e]?` ${t[e]}`:``}`).join(`、`);if(typeof e.answer==`number`&&Number.isInteger(e.answer)&&e.answer>=0){let n=String.fromCharCode(65+e.answer);return t[e.answer]?`(${n}) ${t[e.answer]}`:`(${n})`}return String(e.answer??`請參閱詳解`)}function n(n=[],r={}){let{title:i=`學得快 StudyHub — 個人錯題記憶搶救複習卷`,subjectLabel:a=`全科混合`,includeAnswers:o=!0,includeExplanations:s=!0}=r,c=Array.isArray(n)?n.filter(Boolean):[],l=new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`}),u=c.length===0?`<p style="color:#64748b;padding:24px 0;">目前篩選條件下沒有可匯出的錯題。</p>`:c.map((t,n)=>{let r=e(t.question||t.prompt||`（題幹載入中）`),i=t.readingText?`<div class="reading-box">${e(t.readingText)}</div>`:``,a=t.unitName?`<span class="meta-pill">${e(t.unitName)}</span>`:``,o=t.conceptTag?`<span class="meta-pill tag">#${e(t.conceptTag)}</span>`:``,s=``;return t.type===`fill`?s=`<div class="fill-blank">答：__________________________</div>`:Array.isArray(t.options)&&t.options.length>0&&(s=`<ul class="options-grid">${t.options.map((t,n)=>`<li><strong>(${String.fromCharCode(65+n)})</strong> ${e(t)}</li>`).join(``)}</ul>`),`
          <article class="question-item">
            <div class="question-header">
              <span class="q-num">第 ${n+1} 題</span>
              <div class="q-tags">${a}${o}</div>
            </div>
            ${i}
            <div class="q-stem">${r}</div>
            ${s}
          </article>
        `}).join(``),d=c.length>0&&(o||s)?`
      <section class="answer-sheet">
        <div class="sheet-banner">
          <h2>參考解答與逐題詳解對照表</h2>
          <p>${e(i)}｜共 ${c.length} 題</p>
        </div>
        <div class="answer-list">
          ${c.map((n,r)=>{let i=o?`<div class="ans-line"><strong>標準答案：</strong><span>${e(t(n))}</span></div>`:``,a=s?`<div class="exp-line"><strong>解題思路：</strong>${e(n.explanation||`請複習對應單元核心觀念。`)}</div>`:``;return`
              <div class="answer-item">
                <div class="ans-title"><strong>第 ${r+1} 題</strong> ${n.conceptTag?`<span>#${e(n.conceptTag)}</span>`:``}</div>
                ${i}
                ${a}
              </div>
            `}).join(``)}
        </div>
      </section>
    `:``;return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  <title>${e(i)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
      color: #17324d;
      background: #ffffff;
      margin: 0;
      padding: 20px;
      line-height: 1.55;
      font-size: 13px;
    }
    .sheet-header {
      border-bottom: 2.5px solid #17324d;
      padding-bottom: 10px;
      margin-bottom: 16px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
      flex-wrap: wrap;
    }
    .sheet-header h1 {
      margin: 0;
      font-size: 18px;
      font-weight: 800;
    }
    .sheet-meta {
      font-size: 12px;
      color: #475569;
    }
    .question-item {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .question-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
      gap: 8px;
    }
    .q-num {
      font-weight: 800;
      color: #0f172a;
    }
    .q-tags {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .meta-pill {
      font-size: 11px;
      padding: 1px 7px;
      border-radius: 999px;
      background: #f1f5f9;
      color: #334155;
      border: 1px solid #cbd5e1;
    }
    .meta-pill.tag {
      background: #fff7ed;
      color: #9a3412;
      border-color: #fed7aa;
    }
    .reading-box {
      background: #f8fafc;
      border-left: 3px solid #64748b;
      padding: 6px 10px;
      margin-bottom: 8px;
      font-size: 12px;
      white-space: pre-wrap;
    }
    .q-stem {
      font-weight: 600;
      margin-bottom: 8px;
      white-space: pre-wrap;
    }
    .options-grid {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 5px 12px;
    }
    .fill-blank {
      margin-top: 8px;
      color: #475569;
      font-weight: 600;
    }
    .answer-sheet {
      page-break-before: always;
      break-before: page;
    }
    .sheet-banner {
      border-bottom: 2px solid #17324d;
      padding-bottom: 8px;
      margin-bottom: 14px;
    }
    .sheet-banner h2 {
      margin: 0 0 4px;
      font-size: 16px;
    }
    .sheet-banner p {
      margin: 0;
      font-size: 12px;
      color: #475569;
    }
    .answer-item {
      border-bottom: 1px dashed #cbd5e1;
      padding: 8px 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .ans-title {
      font-size: 13px;
      margin-bottom: 3px;
    }
    .ans-title span {
      font-size: 11px;
      color: #64748b;
      margin-left: 6px;
    }
    .ans-line {
      color: #15803d;
      margin-bottom: 3px;
    }
    .exp-line {
      color: #334155;
      font-size: 12px;
      white-space: pre-wrap;
    }
    @media print {
      body { padding: 0; }
    }
  </style>
</head>
<body>
  <header class="sheet-header">
    <div>
      <h1>${e(i)}</h1>
      <div class="sheet-meta">科目範圍：${e(a)}｜題數：${c.length} 題</div>
    </div>
    <div class="sheet-meta">匯出日期：${e(l)}</div>
  </header>
  <main>${u}</main>
  ${d}
</body>
</html>`}export{e as n,n as t};