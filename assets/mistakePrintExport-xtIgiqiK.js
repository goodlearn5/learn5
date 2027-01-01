import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,s as d,u as f}from"./examPaperPrintEngine-1crgZKHk.js";var p=e({buildPrintableMistakeSheetHtml:()=>g});function m(e){if(!e||typeof e!=`object`)return`請參閱詳解`;if(e.type===`fill`)return`${String(e.answerDisplay??e.answer??`請參閱詳解`)}${e.answerUnit?` ${e.answerUnit}`:``}`.trim();let t=Array.isArray(e.options)?e.options:[];if(Array.isArray(e.answer))return e.answer.map(e=>{let n=Number(e);return`(${String.fromCharCode(65+n)})${t[n]===void 0?``:` ${t[n]}`}`}).join(`、`);if(typeof e.answer==`number`&&Number.isInteger(e.answer)&&e.answer>=0){let n=String.fromCharCode(65+e.answer);return t[e.answer]===void 0?`(${n})`:`(${n}) ${t[e.answer]}`}return String(e.answer??`請參閱詳解`)}function h(e){let t=e?.lastUserAnswer??e?.userAnswer??e?.selectedAnswer??e?.selected;return t==null||t===``?``:e?.type===`fill`?String(t):Array.isArray(t)?t.length===0?``:t.map(e=>{let t=Number(e);return Number.isInteger(t)&&t>=0?`(${String.fromCharCode(65+t)})`:String(e)}).join(`、`):typeof t==`number`&&Number.isInteger(t)&&t>=0?`(${String.fromCharCode(65+t)})`:String(t)}function g(e=[],p={}){let{title:g=`學得快 StudyHub — 個人錯題記憶搶救複習卷`,subjectLabel:_=`全科混合`,includeAnswers:v=!0,includeExplanations:y=!0,includeWorkspace:b=!0,renderRichText:x=null,extraCss:S=``}=p,C=e=>typeof x==`function`?x(String(e??``)):t(e),w=Array.isArray(e)?e.filter(Boolean):[],T=new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`}),E=r(w),D=[],O=w.length===0?`<p style="color:#334155;padding:24px 0;">目前篩選條件下沒有可匯出的錯題。</p>`:E.map(e=>{let r=e.entries[0].originalIndex+1,u=e.entries[e.entries.length-1].originalIndex+1;return`${e.type===`group`?`
            <div class="reading-group-box">
              <div class="reading-group-label">【題組第 ${r}–${u} 題】請閱讀以下內容後作答</div>
              <div class="reading-group-text">${C(e.readingText)}</div>
            </div>
          `:``}${e.entries.map(({item:e,originalIndex:r})=>{let u=r+1,p=f(e),m=C(d(e)||`（題幹載入中）`),g=i(e);if(g){let t=c(e);t&&D.push({no:u,text:t})}let _=g?`<div class="listening-badge">[🎧 英聽題 — 請配合音訊作答]</div>`:``,v=e.isChat||Array.isArray(e.chatMessages)?l(e.chatMessages,C):``,y=a(e.svgContent),x=y?`<div class="q-svg">${y}</div>`:``,S=o(e.photoDataUrl),w=S?`<div class="q-photo"><img src="${t(S)}" alt="第 ${u} 題自建錯題附圖" /></div>`:``,T=e.unitName?`<span class="meta-box">${t(e.unitName)}</span>`:``,E=e.conceptTag?`<span class="meta-box">#${t(e.conceptTag)}</span>`:``,O=[],k=h(e);k&&O.push(`上次誤選：${t(k)}`);let A=Number(e.wrongCount);Number.isFinite(A)&&A>=1&&O.push(`累計錯 ${A} 次`);let j=n(e.errorTag);j&&O.push(`錯因：${t(j)}`);let M=O.length>0?`<div class="prior-meta">${O.join(`｜`)}</div>`:``,N=``;e.type===`fill`?N=`<div class="fill-line">作答欄：__________________________ ${e.answerUnit?`（單位：${t(e.answerUnit)}）`:``}</div>`:Array.isArray(e.options)&&e.options.length>0&&(N=`<ul class="opts-list opts-cols-${s(e.options)}">${e.options.map((e,t)=>`<li class="opt-item"><span class="opt-label">(${String.fromCharCode(65+t)})</span>${C(e)}</li>`).join(``)}</ul>`);let P=b?`
              <div class="workspace-box">
                <div class="workspace-title">訂正與演算區</div>
                <div class="workspace-line"></div>
                <div class="workspace-line"></div>
                <div class="workspace-line"></div>
              </div>
            `:``;return`
            <article class="question-item">
              <div class="question-header">
                <span class="q-num">第 ${u} 題</span>
                <div class="q-tags">${T}${E}</div>
              </div>
              ${M}
              ${_}
              ${v}
              ${x}
              ${w}
              <div class="q-stem">${p?`<span class="q-type-prefix">${p}</span>`:``}${m}</div>
              ${N}
              ${P}
            </article>
          `}).join(``)}`}).join(``),k=w.length>0&&(v||y)?`
      <section class="answer-sheet">
        <div class="sheet-banner">
          <h2>參考解答與逐題詳解對照表</h2>
          <p>${t(g)}｜共 ${w.length} 題</p>
        </div>
        <div class="answer-list">
          ${w.map((e,n)=>{let r=v?`<div class="ans-line"><strong>標準答案：</strong><span>${C(m(e))}</span></div>`:``,i=y?`<div class="exp-line"><strong>解題思路：</strong>${C(e.explanation||`請複習對應單元核心觀念。`)}</div>`:``;return`
              <div class="answer-item">
                <div class="ans-title"><strong>第 ${n+1} 題</strong> ${e.conceptTag?`<span>#${t(e.conceptTag)}</span>`:``}</div>
                ${r}
                ${i}
              </div>
            `}).join(``)}
        </div>
      </section>
    `:``,A=D.length===0?``:`
      <section class="appendix-page">
        <h2>英聽播音原文稿（教師／家長專用）</h2>
        ${D.map(e=>`<div class="script-item"><strong>第 ${e.no} 題：</strong>${C(e.text)}</div>`).join(``)}
      </section>
    `;return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  <title>${t(g)}</title>
  <style>
    ${u}
    .sheet-header {
      border-bottom: 2px solid #0f172a;
      padding-bottom: 9px;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
      flex-wrap: wrap;
    }
    .sheet-header h1 {
      margin: 0;
      font-size: 17px;
      font-weight: 800;
      color: #0f172a;
    }
    .sheet-meta {
      font-size: 11.5px;
      color: #0f172a;
    }
    .question-item {
      border: 1px solid #0f172a;
      padding: 9px 11px;
      margin-bottom: 11px;
      break-inside: avoid;
      page-break-inside: avoid;
      background: #ffffff;
    }
    .question-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      gap: 8px;
      border-bottom: 1px dotted #94a3b8;
      padding-bottom: 3px;
    }
    .q-tags {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
    }
    .meta-box {
      font-size: 10.5px;
      padding: 1px 6px;
      border: 1px solid #0f172a;
      background: #ffffff;
      color: #0f172a;
      font-weight: 600;
    }
    .prior-meta {
      font-size: 10.5px;
      color: #334155;
      margin-bottom: 4px;
      font-weight: 600;
    }
    .q-stem {
      font-weight: 600;
      margin-bottom: 5px;
      white-space: pre-wrap;
      color: #0f172a;
    }
    .workspace-box {
      margin-top: 8px;
      border: 1px dashed #475569;
      padding: 4px 8px 6px;
      background: #ffffff;
    }
    .workspace-title {
      font-size: 10px;
      font-weight: 700;
      color: #334155;
      margin-bottom: 4px;
    }
    .workspace-line {
      border-bottom: 1px solid #94a3b8;
      height: 18px;
    }
    .answer-sheet {
      page-break-before: always;
      break-before: page;
    }
    .sheet-banner {
      border-bottom: 2px solid #0f172a;
      padding-bottom: 6px;
      margin-bottom: 12px;
    }
    .sheet-banner h2 {
      margin: 0 0 3px;
      font-size: 15.5px;
      color: #0f172a;
    }
    .sheet-banner p {
      margin: 0;
      font-size: 11.5px;
      color: #334155;
    }
    .answer-item {
      border-bottom: 1px dashed #64748b;
      padding: 7px 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .ans-title {
      font-size: 12px;
      margin-bottom: 2px;
      color: #0f172a;
    }
    .ans-title span {
      font-size: 10.5px;
      color: #334155;
      margin-left: 6px;
    }
    .ans-line {
      color: #0f172a;
      font-weight: 700;
      margin-bottom: 2px;
    }
    .exp-line {
      color: #0f172a;
      font-size: 11.5px;
      white-space: pre-wrap;
    }
    ${S}
  </style>
</head>
<body>
  <header class="sheet-header">
    <div>
      <h1>${t(g)}</h1>
      <div class="sheet-meta">科目範圍：${t(_)}｜題數：${w.length} 題</div>
    </div>
    <div class="sheet-meta">匯出日期：${t(T)}</div>
  </header>
  <main>${O}</main>
  ${k}
  ${A}
</body>
</html>`}export{p as t};