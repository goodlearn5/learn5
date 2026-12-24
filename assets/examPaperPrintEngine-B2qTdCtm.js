import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";var t=e({SHARED_PRINT_CSS:()=>y,buildExamResultPrintHtml:()=>S,buildUnitNotePrintHtml:()=>C,computeOptionColumns:()=>l,escapeHtml:()=>r,getDisplayStem:()=>f,getErrorTagLabel:()=>o,getListeningScriptText:()=>d,getQuestionTypePrefix:()=>p,groupContiguousReadingBlocks:()=>m,isInAppWebView:()=>s,isListeningQuestion:()=>u,openOrPreviewPrintHtml:()=>E,renderChatMessagesHtml:()=>h,sanitizePrintImageUrl:()=>a,sanitizePrintSvg:()=>i}),n={concept:`觀念模糊`,calc:`計算粗心`,misread:`看錯題意`,time:`時間不夠`};function r(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function i(e=``){let t=String(e||``);return t.includes(`<svg`)?t.replace(/<script[\s\S]*?<\/script>/gi,``).replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,``).replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,``).replace(/javascript:/gi,``):``}function a(e=``){let t=String(e??``).trim();return t&&(/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(t)||/^(https?:|blob:)/i.test(t))?t:``}function o(e){return e?n[e]||String(e):``}function s(e){let t=typeof e==`string`?e:typeof navigator<`u`?String(navigator.userAgent||``):``;return/Line\/|Instagram|FBAN|FBAV|FB_IAB|MicroMessenger/i.test(t)}function c(e=``){return String(e??``).replace(/<[^>]+>/g,``).replace(/\$\$?([^$]+)\$\$?/g,`$1`).replace(/\\[a-zA-Z]+/g,`x`).replace(/[{}]/g,``).replace(/\s+/g,` `).trim()}function l(e=[]){if(!Array.isArray(e)||e.length===0)return 1;let t=0;for(let n of e){let e=c(n).length;e>t&&(t=e)}return t<=10?4:t<=24?2:1}function u(e){return!!(e&&(e.isListening||e.audioText||e.tts))}function d(e){return!e||typeof e!=`object`?``:typeof e.audioText==`string`&&e.audioText.trim()?e.audioText.trim():typeof e.listeningScript==`string`&&e.listeningScript.trim()?e.listeningScript.trim():typeof e.tts==`string`&&e.tts.trim()?e.tts.trim():``}function f(e){let t=String(e?.question||e?.prompt||``);return e?.readingText&&t.replace(/─{4,}\s*【閱讀文本】\s*─{4,}[\s\S]*?─{4,}\s*/g,``).replace(/^請閱讀以下([^\n：:]*)[：:]\s*/u,``).trim()||t}function p(e){return!e||typeof e!=`object`?``:e.type===`multiselect`||Array.isArray(e.answer)?`【多選題】`:e.type===`fill`?`【填充題】`:``}function m(e=[]){let t=[],n=Array.isArray(e)?e:[];for(let e=0;e<n.length;e++){let r=n[e],i=typeof r?.readingText==`string`?r.readingText.trim():``;if(!i){t.push({type:`single`,readingText:``,entries:[{item:r,originalIndex:e}]});continue}let a=t[t.length-1];a&&a.type===`group`&&a.readingText===i?a.entries.push({item:r,originalIndex:e}):t.push({type:`group`,readingText:i,entries:[{item:r,originalIndex:e}]})}return t}function h(e,t){if(!Array.isArray(e)||e.length===0)return``;let n=e.filter(e=>e&&(e.text||e.message||e.content)).map(e=>`<div class="chat-line"><span class="chat-sender">[${r(e.sender||e.name||`訊息`)}]：</span><span class="chat-text">${t(e.text||e.message||e.content||``)}</span></div>`).join(``);return n?`<div class="chat-box">${n}</div>`:``}function g(e){if(!e||typeof e!=`object`)return`請參閱詳解`;if(e.type===`fill`)return`${String(e.answerDisplay??e.answer??`請參閱詳解`)}${e.answerUnit?` ${e.answerUnit}`:``}`.trim();let t=Array.isArray(e.options)?e.options:[];if(Array.isArray(e.answer))return e.answer.map(e=>{let n=Number(e),r=Number.isInteger(n)&&n>=0?String.fromCharCode(65+n):String(e);return t[n]===void 0?`(${r})`:`(${r}) ${t[n]}`}).join(`、`);if(typeof e.answer==`number`&&Number.isInteger(e.answer)&&e.answer>=0){let n=String.fromCharCode(65+e.answer);return t[e.answer]===void 0?`(${n})`:`(${n}) ${t[e.answer]}`}return String(e.answer??`請參閱詳解`)}function _(e,t){if(e==null||e===``)return`未作答`;if(t?.type===`fill`)return String(e);if(Array.isArray(e))return e.length===0?`未作答`:e.map(e=>{let t=Number(e);return Number.isInteger(t)&&t>=0?`(${String.fromCharCode(65+t)})`:String(e)}).join(`、`);let n=Number(e);return typeof e==`number`&&Number.isInteger(n)&&n>=0?`(${String.fromCharCode(65+n)})`:String(e)}function v(e,t){if(e==null||e===``)return new Set;if(Array.isArray(e))return new Set(e.map(Number).filter(e=>Number.isInteger(e)&&e>=0));if(typeof e==`number`&&Number.isInteger(e)&&e>=0)return new Set([e]);if(t&&typeof e==`string`){let t=e.toUpperCase().match(/[A-E]/g);if(t)return new Set(t.map(e=>e.charCodeAt(0)-65))}return new Set}var y=`
  @page {
    size: A4 portrait;
    margin: 12mm 14mm;
    @bottom-center {
      content: "第 " counter(page) " 頁";
      font-size: 9px;
      color: #334155;
    }
  }
  * { box-sizing: border-box; }
  html, body {
    background: #ffffff;
    color: #0f172a;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body {
    font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
    margin: 0;
    padding: 14px 18px;
    font-size: 12px;
    line-height: 1.5;
  }
  .exam-header {
    border-bottom: 2px solid #0f172a;
    padding-bottom: 8px;
    margin-bottom: 14px;
  }
  .exam-header h1 {
    margin: 0 0 4px;
    font-size: 17px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: 0.2px;
  }
  .exam-submeta {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    font-size: 11px;
    color: #0f172a;
    margin-top: 3px;
  }
  .student-info-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 18px;
    font-size: 11.5px;
    font-weight: 700;
    color: #0f172a;
    border-top: 1px solid #0f172a;
    margin-top: 6px;
    padding-top: 6px;
  }
  .reading-group-box {
    border: 1px solid #0f172a;
    border-left: 3.5px solid #0f172a;
    padding: 7px 10px;
    margin: 10px 0 8px;
    background: #ffffff;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .reading-group-label {
    font-size: 11px;
    font-weight: 800;
    color: #0f172a;
    margin-bottom: 4px;
    border-bottom: 1px dotted #475569;
    padding-bottom: 2px;
  }
  .reading-group-text {
    font-size: 11.5px;
    white-space: pre-wrap;
    color: #0f172a;
  }
  .q-block {
    margin-bottom: 11px;
    padding-bottom: 7px;
    border-bottom: 1px dotted #94a3b8;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .q-block:last-child { border-bottom: none; }
  .q-stem-row {
    font-size: 12px;
    font-weight: 600;
    color: #0f172a;
    white-space: pre-wrap;
    margin-bottom: 5px;
  }
  .q-num {
    font-weight: 900;
    color: #0f172a;
    margin-right: 4px;
  }
  .q-type-prefix {
    font-weight: 800;
    color: #0f172a;
    margin-right: 3px;
  }
  .listening-badge {
    display: inline-block;
    border: 1px solid #0f172a;
    padding: 1px 6px;
    font-size: 11px;
    font-weight: 700;
    color: #0f172a;
    margin: 2px 0 5px;
    background: #ffffff;
  }
  .chat-box {
    border: 1px solid #0f172a;
    padding: 6px 9px;
    margin: 5px 0 6px;
    background: #ffffff;
  }
  .chat-line {
    font-size: 11.5px;
    line-height: 1.45;
    margin-bottom: 2px;
  }
  .chat-line:last-child { margin-bottom: 0; }
  .chat-sender { font-weight: 800; color: #0f172a; }
  .q-svg {
    margin: 5px 0 6px;
    max-width: 100%;
    overflow: hidden;
  }
  .q-svg svg {
    max-width: 100%;
    max-height: 175px;
    height: auto;
  }
  .q-photo {
    margin: 5px 0 6px;
  }
  .q-photo img {
    max-width: 100%;
    max-height: 185px;
    border: 1px solid #0f172a;
    display: block;
  }
  .opts-list {
    list-style: none;
    margin: 4px 0 0;
    padding: 0 0 0 14px;
    display: grid;
    gap: 3px 12px;
    font-size: 11.5px;
    color: #0f172a;
  }
  .opts-cols-1 { grid-template-columns: 1fr; }
  .opts-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .opts-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .opt-item {
    padding: 2px 4px;
    border: 1px solid transparent;
    border-radius: 3px;
    word-break: break-word;
  }
  .opt-label {
    font-weight: 800;
    color: #0f172a;
    margin-right: 3px;
  }
  .opt-correct {
    border: 2px solid #0f172a;
    font-weight: 700;
    padding: 2px 6px;
  }
  .opt-wrong {
    border: 1.5px dashed #475569;
    padding: 2px 6px;
  }
  .opt-mark {
    font-weight: 800;
    color: #0f172a;
    margin-left: 4px;
    font-size: 10.5px;
  }
  .fill-line {
    margin: 6px 0 2px 14px;
    font-size: 11.5px;
    font-weight: 700;
    color: #0f172a;
  }
  .review-meta {
    margin: 5px 0 0 14px;
    font-size: 11px;
    color: #0f172a;
    border-left: 2.5px solid #0f172a;
    padding-left: 8px;
  }
  .review-exp {
    margin-top: 2px;
    font-size: 11px;
    color: #0f172a;
    white-space: pre-wrap;
  }
  .appendix-page {
    page-break-before: always;
    break-before: page;
    padding-top: 4px;
  }
  .appendix-page h2 {
    margin: 0 0 10px;
    font-size: 15px;
    font-weight: 800;
    color: #0f172a;
    border-bottom: 2px solid #0f172a;
    padding-bottom: 5px;
  }
  .script-item {
    border-bottom: 1px dashed #64748b;
    padding: 7px 0;
    font-size: 11.5px;
    break-inside: avoid;
    page-break-inside: avoid;
    white-space: pre-wrap;
  }
  @media print {
    body { padding: 0; }
  }
`;function b(e,t){let n=String(t?.examTitle||t?.title||``).trim();if(n)return n;let r=Array.from(new Set((Array.isArray(e)?e:[]).map(e=>String(e?.unitName||e?.questionObj?.unitName||``).trim()).filter(Boolean)));return r.length===1?`${r[0]} 評量試卷`:r.length>1?`綜合評量試卷（涵蓋 ${r.length} 個單元）`:`學得快 StudyHub 評量試卷`}function x(e){return!e||typeof e!=`object`?null:{q:e.questionObj&&typeof e.questionObj==`object`?{...e.questionObj,...e}:e,userPick:e.userAnswer===void 0?e.selectedAnswer===void 0?e.selected===void 0?e.studentAnswer:e.selected:e.selectedAnswer:e.userAnswer,isCorrect:e.isCorrect}}function S(e=[],t={}){let{mode:n=`blank_sheet`,examMeta:o=null,renderRichText:s=null,extraCss:c=``}=t,S=e=>typeof s==`function`?s(String(e??``)):r(e),C=(Array.isArray(e)?e:[]).map(x).filter(Boolean),w=C.map(e=>e.q),T=m(w),E=n===`blank_sheet`,D=n===`student_review`,O=b(w,o),k=E?``:D?`（學生作答訂正詳解卷）`:`（標準答案與詳解卷）`,A=r(new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`})),j=Number(o?.timeLimitMin||o?.durationMinutes||0),M=[],N=C.length===0?`<p>目前沒有可列印的試題。</p>`:T.map(e=>{let t=e.entries[0].originalIndex+1,n=e.entries[e.entries.length-1].originalIndex+1;return`${e.type===`group`?`
            <div class="reading-group-box">
              <div class="reading-group-label">【題組第 ${t}–${n} 題】請閱讀以下內容後作答</div>
              <div class="reading-group-text">${S(e.readingText)}</div>
            </div>
          `:``}${e.entries.map(({originalIndex:e})=>{let{q:t,userPick:n,isCorrect:o}=C[e],s=e+1,c=p(t),m=S(f(t)),y=u(t);if(y){let e=d(t);e&&M.push({no:s,text:e})}let b=y?`<div class="listening-badge">[🎧 英聽題 — 請配合音訊作答]</div>`:``,x=t.isChat||Array.isArray(t.chatMessages)?h(t.chatMessages,S):``,w=i(t.svgContent),T=w?`<div class="q-svg">${w}</div>`:``,O=a(t.photoDataUrl),k=O?`<div class="q-photo"><img src="${r(O)}" alt="第 ${s} 題附圖" /></div>`:``,A=``;if(t.type===`fill`)A=`<div class="fill-line">作答欄：__________________________ ${t.answerUnit?`（單位：${r(t.answerUnit)}）`:``}</div>`;else if(Array.isArray(t.options)&&t.options.length>0){let e=l(t.options),r=t.type===`multiselect`||Array.isArray(t.answer),i=v(t.answer,r),a=D?v(n,r):new Set;A=`<ul class="opts-list opts-cols-${e}">${t.options.map((e,t)=>{let n=String.fromCharCode(65+t),r=!E&&i.has(t),o=D&&a.has(t)&&!i.has(t),s=r?`opt-item opt-correct`:o?`opt-item opt-wrong`:`opt-item`,c=r?`<span class="opt-mark">【正解 ✓】</span>`:o?`<span class="opt-mark">【誤選 ✗】</span>`:``;return`<li class="${s}"><span class="opt-label">(${n})</span>${S(e)}${c}</li>`}).join(``)}</ul>`}let j=``;return E||(j=`
                <div class="review-meta">
                  <div><strong>標準答案：</strong>${S(g(t))}${D?`｜<strong>學生作答：</strong>${S(_(n,t))} ${o===!0?`（正確 ✓）`:o===!1?`（錯誤 ✗）`:``}`:``}</div>
                  ${t.explanation?`<div class="review-exp"><strong>詳解：</strong>${S(t.explanation)}</div>`:``}
                </div>
              `),`
              <article class="q-block">
                <div class="q-stem-row"><span class="q-num">${s}.</span>${c?`<span class="q-type-prefix">${c}</span>`:``}${m}</div>
                ${b}
                ${x}
                ${T}
                ${k}
                ${A}
                ${j}
              </article>
            `}).join(``)}`}).join(``),P=M.length===0?``:`
      <section class="appendix-page">
        <h2>英聽播音原文稿（教師／家長專用）</h2>
        ${M.map(e=>`<div class="script-item"><strong>第 ${e.no} 題：</strong>${S(e.text)}</div>`).join(``)}
      </section>
    `,F=[`<span>日期：${A}</span>`,`<span>題數：共 ${C.length} 題</span>`,...j>0?[`<span>作答時間：${j} 分鐘</span>`]:[]],I=E?`<div class="student-info-bar"><span>班級：__________</span><span>座號：______</span><span>姓名：______________</span><span>得分：________</span></div>`:D&&(o?.studentName||o?.className)?`<div class="student-info-bar"><span>班級：${r(o?.className||`__________`)}</span><span>姓名：${r(o?.studentName||`______________`)}</span></div>`:``;return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  <title>${r(O)}${r(k)}</title>
  <style>
    ${y}
    ${c}
  </style>
</head>
<body>
  <header class="exam-header">
    <h1>${r(O)}${r(k)}</h1>
    <div class="exam-submeta">${F.join(``)}</div>
    ${I}
  </header>
  <main>${N}</main>
  ${P}
</body>
</html>`}function C(e,{stickyText:t=``,renderRichText:n=null,extraCss:i=``}={}){let a=e=>typeof n==`function`?n(String(e??``)):r(e),o=String(e?.unitName||e?.title||`單元重點筆記`),s=r(new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`})),c=(e,t)=>{let n=Array.isArray(t)?t.filter(e=>String(e??``).trim()):[];return n.length===0?``:`
      <section class="note-section">
        <h2>${r(e)}</h2>
        <ul class="note-list">
          ${n.map(e=>`<li>${a(e)}</li>`).join(``)}
        </ul>
      </section>
    `},l=c(`核心公式與關鍵式`,e?.keyFormulas),u=c(`必考核心觀念`,e?.coreConcepts),d=c(`常見陷阱與易錯提醒`,e?.examTraps),f=String(e?.mnemonics||``).trim()?`
      <section class="note-section">
        <h2>記憶口訣</h2>
        <div class="note-box">${a(e.mnemonics)}</div>
      </section>
    `:``,p=String(t||``).trim()?`
      <section class="note-section">
        <h2>個人便利貼筆記</h2>
        <div class="note-box sticky-box">${a(t)}</div>
      </section>
    `:``,m=[e?.subjectName||e?.subjectId?`科目：${r(e.subjectName||e.subjectId)}`:``,e?.gradeName||e?.gradeId?`年段：${r(e.gradeName||e.gradeId)}`:``,`列印日期：${s}`].filter(Boolean);return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  <title>${r(o)} — 重點講義</title>
  <style>
    ${y}
    .note-section {
      margin-bottom: 14px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .note-section h2 {
      font-size: 13.5px;
      font-weight: 800;
      color: #0f172a;
      border-left: 4px solid #0f172a;
      border-bottom: 1px solid #0f172a;
      padding: 2px 0 3px 8px;
      margin: 0 0 7px;
    }
    .note-list {
      margin: 0;
      padding-left: 20px;
      font-size: 12px;
      line-height: 1.6;
    }
    .note-list li {
      margin-bottom: 4px;
      white-space: pre-wrap;
    }
    .note-box {
      border: 1px solid #0f172a;
      padding: 8px 10px;
      font-size: 12px;
      line-height: 1.6;
      white-space: pre-wrap;
    }
    .sticky-box {
      border-style: dashed;
      border-width: 1.5px;
    }
    ${i}
  </style>
</head>
<body>
  <header class="exam-header">
    <h1>${r(o)}</h1>
    <div class="exam-submeta">${m.map(e=>`<span>${e}</span>`).join(``)}</div>
  </header>
  <main>
    ${l}
    ${u}
    ${d}
    ${f}
    ${p}
  </main>
</body>
</html>`}function w(e,t=`studyhub-exam`){if(typeof document>`u`)return!1;let n=String(t||`studyhub-exam`).replace(/[\\/:*?"<>|]+/g,`_`).trim()||`studyhub-exam`,r=new Blob([e],{type:`text/html;charset=utf-8`}),i=URL.createObjectURL(r),a=document.createElement(`a`);return a.href=i,a.download=n.endsWith(`.html`)?n:`${n}.html`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(i),1e3),!0}function T(e,t=`studyhub-exam`){if(typeof document>`u`||!document.body)return!1;let n=document.getElementById(`studyhub-print-preview-overlay`);n&&n.remove();let r=document.createElement(`div`);r.id=`studyhub-print-preview-overlay`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.style.cssText=`position:fixed;inset:0;z-index:99999;background:#ffffff;display:flex;flex-direction:column;`;let i=document.createElement(`div`);i.style.cssText=`display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;border-bottom:2px solid #0f172a;background:#f8fafc;flex-shrink:0;`;let a=(e,t=!1)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.style.cssText=t?`padding:8px 14px;border:2px solid #0f172a;background:#0f172a;color:#ffffff;font-weight:800;font-size:13px;border-radius:8px;cursor:pointer;`:`padding:8px 14px;border:2px solid #0f172a;background:#ffffff;color:#0f172a;font-weight:800;font-size:13px;border-radius:8px;cursor:pointer;`,n},o=a(`🖨️ 呼叫系統列印`,!0),s=a(`💾 下載考卷 HTML（外部瀏覽器存 PDF）`,!1),c=a(`關閉`,!1);c.style.marginLeft=`auto`;let l=document.createElement(`iframe`);l.title=String(t||`考卷預覽`),l.style.cssText=`flex:1;width:100%;border:0;background:#ffffff;`,l.srcdoc=e;let u=e=>{e.key===`Escape`&&d()},d=()=>{document.removeEventListener(`keydown`,u);try{r.remove()}catch{}};return o.onclick=()=>{try{l.contentWindow?.focus(),l.contentWindow?.print()}catch{w(e,t)}},s.onclick=()=>{w(e,t)},c.onclick=d,document.addEventListener(`keydown`,u),i.appendChild(o),i.appendChild(s),i.appendChild(c),r.appendChild(i),r.appendChild(l),document.body.appendChild(r),!0}function E(e,t=`studyhub-exam`){if(typeof window>`u`||typeof document>`u`)return!1;if(s())return T(e,t);let n=null;try{n=window.open(``,`_blank`)}catch{n=null}if(!n)return T(e,t);try{n.opener=null}catch{}try{n.document.open(),n.document.write(e),n.document.close();let t=()=>{try{n.focus(),n.print()}catch{}},r=n.document.fonts&&typeof n.document.fonts.ready?.then==`function`?n.document.fonts.ready:Promise.resolve(),i=!1,a=()=>{i||(i=!0,setTimeout(t,80))};return r.then(a,a),setTimeout(a,500),!0}catch{try{n.close()}catch{}return T(e,t)}}export{f as a,p as c,E as d,h as f,t as i,m as l,i as m,l as n,o,a as p,r,d as s,y as t,u};