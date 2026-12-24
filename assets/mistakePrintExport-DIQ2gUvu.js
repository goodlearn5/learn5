import{a as e,c as t,f as n,l as r,m as i,n as a,o,p as s,r as c,s as l,t as u,u as d}from"./examPaperPrintEngine-B2qTdCtm.js";function f(e){if(!e||typeof e!=`object`)return`請參閱詳解`;if(e.type===`fill`)return`${String(e.answerDisplay??e.answer??`請參閱詳解`)}${e.answerUnit?` ${e.answerUnit}`:``}`.trim();let t=Array.isArray(e.options)?e.options:[];if(Array.isArray(e.answer))return e.answer.map(e=>{let n=Number(e);return`(${String.fromCharCode(65+n)})${t[n]===void 0?``:` ${t[n]}`}`}).join(`、`);if(typeof e.answer==`number`&&Number.isInteger(e.answer)&&e.answer>=0){let n=String.fromCharCode(65+e.answer);return t[e.answer]===void 0?`(${n})`:`(${n}) ${t[e.answer]}`}return String(e.answer??`請參閱詳解`)}function p(e){let t=e?.lastUserAnswer??e?.userAnswer??e?.selectedAnswer??e?.selected;return t==null||t===``?``:e?.type===`fill`?String(t):Array.isArray(t)?t.length===0?``:t.map(e=>{let t=Number(e);return Number.isInteger(t)&&t>=0?`(${String.fromCharCode(65+t)})`:String(e)}).join(`、`):typeof t==`number`&&Number.isInteger(t)&&t>=0?`(${String.fromCharCode(65+t)})`:String(t)}function m(m=[],h={}){let{title:g=`學得快 StudyHub — 個人錯題記憶搶救複習卷`,subjectLabel:_=`全科混合`,includeAnswers:v=!0,includeExplanations:y=!0,includeWorkspace:b=!0,renderRichText:x=null,extraCss:S=``}=h,C=e=>typeof x==`function`?x(String(e??``)):c(e),w=Array.isArray(m)?m.filter(Boolean):[],T=new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`}),E=r(w),D=[],O=w.length===0?`<p style="color:#334155;padding:24px 0;">目前篩選條件下沒有可匯出的錯題。</p>`:E.map(r=>{let u=r.entries[0].originalIndex+1,f=r.entries[r.entries.length-1].originalIndex+1;return`${r.type===`group`?`
            <div class="reading-group-box">
              <div class="reading-group-label">【題組第 ${u}–${f} 題】請閱讀以下內容後作答</div>
              <div class="reading-group-text">${C(r.readingText)}</div>
            </div>
          `:``}${r.entries.map(({item:r,originalIndex:u})=>{let f=u+1,m=t(r),h=C(e(r)||`（題幹載入中）`),g=d(r);if(g){let e=l(r);e&&D.push({no:f,text:e})}let _=g?`<div class="listening-badge">[🎧 英聽題 — 請配合音訊作答]</div>`:``,v=r.isChat||Array.isArray(r.chatMessages)?n(r.chatMessages,C):``,y=i(r.svgContent),x=y?`<div class="q-svg">${y}</div>`:``,S=s(r.photoDataUrl),w=S?`<div class="q-photo"><img src="${c(S)}" alt="第 ${f} 題自建錯題附圖" /></div>`:``,T=r.unitName?`<span class="meta-box">${c(r.unitName)}</span>`:``,E=r.conceptTag?`<span class="meta-box">#${c(r.conceptTag)}</span>`:``,O=[],k=p(r);k&&O.push(`上次誤選：${c(k)}`);let A=Number(r.wrongCount);Number.isFinite(A)&&A>=1&&O.push(`累計錯 ${A} 次`);let j=o(r.errorTag);j&&O.push(`錯因：${c(j)}`);let M=O.length>0?`<div class="prior-meta">${O.join(`｜`)}</div>`:``,N=``;r.type===`fill`?N=`<div class="fill-line">作答欄：__________________________ ${r.answerUnit?`（單位：${c(r.answerUnit)}）`:``}</div>`:Array.isArray(r.options)&&r.options.length>0&&(N=`<ul class="opts-list opts-cols-${a(r.options)}">${r.options.map((e,t)=>`<li class="opt-item"><span class="opt-label">(${String.fromCharCode(65+t)})</span>${C(e)}</li>`).join(``)}</ul>`);let P=b?`
              <div class="workspace-box">
                <div class="workspace-title">訂正與演算區</div>
                <div class="workspace-line"></div>
                <div class="workspace-line"></div>
                <div class="workspace-line"></div>
              </div>
            `:``;return`
            <article class="question-item">
              <div class="question-header">
                <span class="q-num">第 ${f} 題</span>
                <div class="q-tags">${T}${E}</div>
              </div>
              ${M}
              ${_}
              ${v}
              ${x}
              ${w}
              <div class="q-stem">${m?`<span class="q-type-prefix">${m}</span>`:``}${h}</div>
              ${N}
              ${P}
            </article>
          `}).join(``)}`}).join(``),k=w.length>0&&(v||y)?`
      <section class="answer-sheet">
        <div class="sheet-banner">
          <h2>參考解答與逐題詳解對照表</h2>
          <p>${c(g)}｜共 ${w.length} 題</p>
        </div>
        <div class="answer-list">
          ${w.map((e,t)=>{let n=v?`<div class="ans-line"><strong>標準答案：</strong><span>${C(f(e))}</span></div>`:``,r=y?`<div class="exp-line"><strong>解題思路：</strong>${C(e.explanation||`請複習對應單元核心觀念。`)}</div>`:``;return`
              <div class="answer-item">
                <div class="ans-title"><strong>第 ${t+1} 題</strong> ${e.conceptTag?`<span>#${c(e.conceptTag)}</span>`:``}</div>
                ${n}
                ${r}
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
  <title>${c(g)}</title>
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
      <h1>${c(g)}</h1>
      <div class="sheet-meta">科目範圍：${c(_)}｜題數：${w.length} 題</div>
    </div>
    <div class="sheet-meta">匯出日期：${c(T)}</div>
  </header>
  <main>${O}</main>
  ${k}
  ${A}
</body>
</html>`}export{m as buildPrintableMistakeSheetHtml};