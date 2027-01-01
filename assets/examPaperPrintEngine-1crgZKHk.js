const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vendor-katex-DMZ4qLFT.css"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Bt as t}from"./security-core-D1kimChZ.js";var n=e({PRINT_CSP_META:()=>a,SHARED_PRINT_CSS:()=>M,buildExamResultPrintHtml:()=>F,buildUnitNotePrintHtml:()=>I,collectKatexPrintCss:()=>_,computeOptionColumns:()=>S,escapeHtml:()=>i,getDisplayStem:()=>T,getErrorTagLabel:()=>y,getListeningScriptText:()=>w,getQuestionTypePrefix:()=>E,groupContiguousReadingBlocks:()=>D,isInAppWebView:()=>b,isListeningQuestion:()=>C,openOrPreviewPrintHtml:()=>z,renderChatMessagesHtml:()=>O,sanitizePrintImageUrl:()=>v,sanitizePrintSvg:()=>h}),r={concept:`觀念模糊`,calc:`計算粗心`,misread:`看錯題意`,time:`時間不夠`};function i(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var a=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data: https:; font-src data: https:;" />`,o=[`a`,`style`,`script`,`foreignObject`,`iframe`,`object`,`embed`,`form`,`animate`,`set`,`animateMotion`,`animateTransform`,`use`,`image`,`feImage`,`audio`,`video`,`link`,`meta`,`base`],s=new Set(o.map(e=>e.toLowerCase())),c=new Set([`href`,`xlink:href`,`style`,`onerror`,`onload`,`onclick`,`onmouseover`,`onfocus`,`onmouseenter`,`values`,`onbegin`,`onend`,`onrepeat`,`formaction`,`action`,`src`,`srcdoc`,`srcset`,`data`,`poster`,`background`,`dynsrc`,`lowsrc`,`ping`]),l={amp:`&`,lt:`<`,gt:`>`,quot:`"`,apos:`'`,colon:`:`,tab:`	`,newline:`
`,nbsp:` `};function u(e=``){let t=String(e);for(let e=0;e<2;e++){let e=t.replace(/&#x([0-9a-f]+);?/gi,(e,t)=>{let n=Number.parseInt(t,16);return Number.isFinite(n)&&n>=0&&n<=1114111?String.fromCodePoint(n):``}).replace(/&#([0-9]+);?/g,(e,t)=>{let n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0&&n<=1114111?String.fromCodePoint(n):``}).replace(/&([a-z]+);?/gi,(e,t)=>l[t.toLowerCase()]??e);if(e===t)break;t=e}return t}function d(e=``){let t=u(e).replace(/[\u0000-\u0020\u007f]+/g,``).toLowerCase();return t.includes(`javascript:`)||t.includes(`vbscript:`)||t.includes(`data:`)}function f(e,t=``,n=!1,r=!1){if(n)return`</${e}>`;let i=[],a=0,o=t.length;for(;a<o;){for(;a<o&&/[\s/]/.test(t[a]);)a++;if(a>=o)break;let e=a;for(;a<o&&!/[\s=/>]/.test(t[a]);)a++;let n=t.slice(e,a);if(!n){a++;continue}for(;a<o&&/[\s]/.test(t[a]);)a++;let r=!1,s=``;if(a<o&&t[a]===`=`){for(r=!0,a++;a<o&&/[\s]/.test(t[a]);)a++;if(a<o&&(t[a]===`"`||t[a]===`'`)){let e=t[a++],n=a;for(;a<o&&t[a]!==e;)a++;s=t.slice(n,a),a<o&&a++}else{let e=a;for(;a<o&&!/[\s>]/.test(t[a]);)a++;s=t.slice(e,a)}}let l=n.toLowerCase();if(!(l.startsWith(`on`)||c.has(l)||r&&d(s))){if(!r)i.push(n);else{let e=s.replace(/"/g,`&quot;`);i.push(`${n}="${e}"`)}}}return`<${e}${i.length?` ${i.join(` `)}`:``}${r?` />`:`>`}`}function p(e){if(typeof DOMParser>`u`||typeof XMLSerializer>`u`)return null;let t=/^<svg\b(?![^>]*\bxmlns\s*=)/i.test(e.trim())?e.trim().replace(/^<svg\b/i,`<svg xmlns="http://www.w3.org/2000/svg"`):e,n;try{n=new DOMParser().parseFromString(t,`image/svg+xml`)}catch{return null}if(!n||n.querySelector(`parsererror`))return null;let r=n.documentElement;if(!r||String(r.localName||r.tagName||``).toLowerCase()!==`svg`)return``;let i=e=>{let t=Array.from(e.childNodes||[]);for(let e of t)if(e.nodeType===8||e.nodeType===7)e.remove();else if(e.nodeType===1){let t=String(e.localName||e.tagName||``).toLowerCase();if(s.has(t)){e.remove();continue}for(let t of Array.from(e.attributes||[])){let n=String(t.name||``).toLowerCase();(n.startsWith(`on`)||c.has(n)||d(t.value||``))&&e.removeAttribute(t.name)}i(e)}};for(let e of Array.from(r.attributes||[])){let t=String(e.name||``).toLowerCase();(t.startsWith(`on`)||c.has(t)||d(e.value||``))&&r.removeAttribute(e.name)}return i(r),new XMLSerializer().serializeToString(r)}function m(e=``){let t=String(e||``);t=t.replace(/<!--[\s\S]*?-->/g,``).replace(/<!\[CDATA\[[\s\S]*?\]\]>/g,``).replace(/<\?[\s\S]*?\?>/g,``);let n,r=o.join(`|`),i=RegExp(`<(${r})(?:[\\s/>][\\s\\S]*?)?>[\\s\\S]*?<\\/\\1\\s*>`,`gi`),a=RegExp(`<\\/?(${r})(?:[\\s/>][^>]*)?\\/?>`,`gi`);do n=t,t=t.replace(i,``).replace(a,``);while(t!==n);let c=``,l=0,u=t.length;for(;l<u;){let e=t.indexOf(`<`,l);if(e===-1){c+=t.slice(l);break}c+=t.slice(l,e);let n=e+1,r=``;for(;n<u;){let e=t[n];if(r)e===r&&(r=``);else if(e===`"`||e===`'`)r=e;else if(e===`>`)break;n++}if(n>=u)break;let i=t.slice(e+1,n).trim(),a=i.startsWith(`/`),o=a?i.slice(1).trim():i,d=!a&&o.endsWith(`/`),p=d?o.slice(0,-1):o,m=p.match(/^([a-zA-Z][a-zA-Z0-9:_-]*)/);if(!m){l=n+1;continue}let h=m[1];if(s.has(h.toLowerCase())){l=n+1;continue}let g=p.slice(h.length);c+=f(h,g,a,d),l=n+1}return c.trim()}function h(e=``,t={}){let n=String(e||``);if(!/<svg[\s/>]/i.test(n))return``;let r=t?.purifier;if(r&&typeof r.sanitize==`function`){let e=String(r.sanitize(n,{USE_PROFILES:{svg:!0},FORBID_TAGS:o,FORBID_ATTR:Array.from(c)})||``).trim();return/<svg[\s/>]/i.test(e)?e:``}let i=m(n);if(!/<svg[\s/>]/i.test(i))return``;let a=p(i);return a===null?i:/<svg[\s/>]/i.test(a)?a:``}function g(e=``){let t=String(e??``);return!t||/http-equiv\s*=\s*["']?Content-Security-Policy/i.test(t)?t:/<head\b[^>]*>/i.test(t)?t.replace(/<head\b[^>]*>/i,e=>`${e}\n  ${a}`):`${a}\n${t}`}async function _(){if(typeof document>`u`)return``;try{await t(()=>import(`./vendor-katex-B-MFBuJT.js`).then(e=>e.r),__vite__mapDeps([0]),import.meta.url)}catch{}let e=[],n=Array.from(document.styleSheets||[]);for(let t of n){let n;try{n=t.cssRules}catch{continue}if(!n)continue;let r=t.href||(typeof window<`u`?window.location.href:``);for(let t of Array.from(n)){let n=t?.cssText||``;if(!n||!(/\.katex\b/i.test(n)||/@font-face/i.test(n)&&/KaTeX_/i.test(n)))continue;let i=r?n.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi,(e,t,n)=>{let i=String(n||``).trim();if(!i||/^(data:|https?:|blob:|#)/i.test(i))return e;try{return`url("${new URL(i,r).href}")`}catch{return e}}):n;e.push(i)}}return e.join(`
`)}function v(e=``){let t=String(e??``).trim();return t&&(/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(t)||/^(https?:|blob:)/i.test(t))?t:``}function y(e){return e?r[e]||String(e):``}function b(e){let t=typeof e==`string`?e:typeof navigator<`u`?String(navigator.userAgent||``):``;return/Line\/|Instagram|FBAN|FBAV|FB_IAB|MicroMessenger/i.test(t)}function x(e=``){return String(e??``).replace(/<[^>]+>/g,``).replace(/\$\$?([^$]+)\$\$?/g,`$1`).replace(/\\[a-zA-Z]+/g,`x`).replace(/[{}]/g,``).replace(/\s+/g,` `).trim()}function S(e=[]){if(!Array.isArray(e)||e.length===0)return 1;let t=0;for(let n of e){let e=x(n).length;e>t&&(t=e)}return t<=10?4:t<=24?2:1}function C(e){return!!(e&&(e.isListening||e.audioText||e.tts))}function w(e){return!e||typeof e!=`object`?``:typeof e.audioText==`string`&&e.audioText.trim()?e.audioText.trim():typeof e.listeningScript==`string`&&e.listeningScript.trim()?e.listeningScript.trim():typeof e.tts==`string`&&e.tts.trim()?e.tts.trim():``}function T(e){let t=String(e?.question||e?.prompt||``);return e?.readingText&&t.replace(/─{4,}\s*【閱讀文本】\s*─{4,}[\s\S]*?─{4,}\s*/g,``).replace(/^請閱讀以下([^\n：:]*)[：:]\s*/u,``).trim()||t}function E(e){return!e||typeof e!=`object`?``:e.type===`multiselect`||Array.isArray(e.answer)?`【多選題】`:e.type===`fill`?`【填充題】`:``}function D(e=[]){let t=[],n=Array.isArray(e)?e:[];for(let e=0;e<n.length;e++){let r=n[e],i=typeof r?.readingText==`string`?r.readingText.trim():``;if(!i){t.push({type:`single`,readingText:``,entries:[{item:r,originalIndex:e}]});continue}let a=t[t.length-1];a&&a.type===`group`&&a.readingText===i?a.entries.push({item:r,originalIndex:e}):t.push({type:`group`,readingText:i,entries:[{item:r,originalIndex:e}]})}return t}function O(e,t){if(!Array.isArray(e)||e.length===0)return``;let n=e.filter(e=>e&&(e.text||e.message||e.content)).map(e=>`<div class="chat-line"><span class="chat-sender">[${i(e.sender||e.name||`訊息`)}]：</span><span class="chat-text">${t(e.text||e.message||e.content||``)}</span></div>`).join(``);return n?`<div class="chat-box">${n}</div>`:``}function k(e){if(!e||typeof e!=`object`)return`請參閱詳解`;if(e.type===`fill`)return`${String(e.answerDisplay??e.answer??`請參閱詳解`)}${e.answerUnit?` ${e.answerUnit}`:``}`.trim();let t=Array.isArray(e.options)?e.options:[];if(Array.isArray(e.answer))return e.answer.map(e=>{let n=Number(e),r=Number.isInteger(n)&&n>=0?String.fromCharCode(65+n):String(e);return t[n]===void 0?`(${r})`:`(${r}) ${t[n]}`}).join(`、`);if(typeof e.answer==`number`&&Number.isInteger(e.answer)&&e.answer>=0){let n=String.fromCharCode(65+e.answer);return t[e.answer]===void 0?`(${n})`:`(${n}) ${t[e.answer]}`}return String(e.answer??`請參閱詳解`)}function A(e,t){if(e==null||e===``)return`未作答`;if(t?.type===`fill`)return String(e);if(Array.isArray(e))return e.length===0?`未作答`:e.map(e=>{let t=Number(e);return Number.isInteger(t)&&t>=0?`(${String.fromCharCode(65+t)})`:String(e)}).join(`、`);let n=Number(e);return typeof e==`number`&&Number.isInteger(n)&&n>=0?`(${String.fromCharCode(65+n)})`:String(e)}function j(e,t){if(e==null||e===``)return new Set;if(Array.isArray(e))return new Set(e.map(Number).filter(e=>Number.isInteger(e)&&e>=0));if(typeof e==`number`&&Number.isInteger(e)&&e>=0)return new Set([e]);if(t&&typeof e==`string`){let t=e.toUpperCase().match(/[A-E]/g);if(t)return new Set(t.map(e=>e.charCodeAt(0)-65))}return new Set}var M=`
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
`;function N(e,t){let n=String(t?.examTitle||t?.title||``).trim();if(n)return n;let r=Array.from(new Set((Array.isArray(e)?e:[]).map(e=>String(e?.unitName||e?.questionObj?.unitName||``).trim()).filter(Boolean)));return r.length===1?`${r[0]} 評量試卷`:r.length>1?`綜合評量試卷（涵蓋 ${r.length} 個單元）`:`學得快 StudyHub 評量試卷`}function P(e){return!e||typeof e!=`object`?null:{q:e.questionObj&&typeof e.questionObj==`object`?{...e.questionObj,...e}:e,userPick:e.userAnswer===void 0?e.selectedAnswer===void 0?e.selected===void 0?e.studentAnswer:e.selected:e.selectedAnswer:e.userAnswer,isCorrect:e.isCorrect}}function F(e=[],t={}){let{mode:n=`blank_sheet`,examMeta:r=null,renderRichText:o=null,extraCss:s=``}=t,c=e=>typeof o==`function`?o(String(e??``)):i(e),l=(Array.isArray(e)?e:[]).map(P).filter(Boolean),u=l.map(e=>e.q),d=D(u),f=n===`blank_sheet`,p=n===`student_review`,m=N(u,r),g=f?``:p?`（學生作答訂正詳解卷）`:`（標準答案與詳解卷）`,_=i(new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`})),y=Number(r?.timeLimitMin||r?.durationMinutes||0),b=[],x=l.length===0?`<p>目前沒有可列印的試題。</p>`:d.map(e=>{let t=e.entries[0].originalIndex+1,n=e.entries[e.entries.length-1].originalIndex+1;return`${e.type===`group`?`
            <div class="reading-group-box">
              <div class="reading-group-label">【題組第 ${t}–${n} 題】請閱讀以下內容後作答</div>
              <div class="reading-group-text">${c(e.readingText)}</div>
            </div>
          `:``}${e.entries.map(({originalIndex:e})=>{let{q:t,userPick:n,isCorrect:r}=l[e],a=e+1,o=E(t),s=c(T(t)),u=C(t);if(u){let e=w(t);e&&b.push({no:a,text:e})}let d=u?`<div class="listening-badge">[🎧 英聽題 — 請配合音訊作答]</div>`:``,m=t.isChat||Array.isArray(t.chatMessages)?O(t.chatMessages,c):``,g=h(t.svgContent),_=g?`<div class="q-svg">${g}</div>`:``,y=v(t.photoDataUrl),x=y?`<div class="q-photo"><img src="${i(y)}" alt="第 ${a} 題附圖" /></div>`:``,D=``;if(t.type===`fill`)D=`<div class="fill-line">作答欄：__________________________ ${t.answerUnit?`（單位：${i(t.answerUnit)}）`:``}</div>`;else if(Array.isArray(t.options)&&t.options.length>0){let e=S(t.options),r=t.type===`multiselect`||Array.isArray(t.answer),i=j(t.answer,r),a=p?j(n,r):new Set;D=`<ul class="opts-list opts-cols-${e}">${t.options.map((e,t)=>{let n=String.fromCharCode(65+t),r=!f&&i.has(t),o=p&&a.has(t)&&!i.has(t),s=r?`opt-item opt-correct`:o?`opt-item opt-wrong`:`opt-item`,l=r?`<span class="opt-mark">【正解 ✓】</span>`:o?`<span class="opt-mark">【誤選 ✗】</span>`:``;return`<li class="${s}"><span class="opt-label">(${n})</span>${c(e)}${l}</li>`}).join(``)}</ul>`}let M=``;return f||(M=`
                <div class="review-meta">
                  <div><strong>標準答案：</strong>${c(k(t))}${p?`｜<strong>學生作答：</strong>${c(A(n,t))} ${r===!0?`（正確 ✓）`:r===!1?`（錯誤 ✗）`:``}`:``}</div>
                  ${t.explanation?`<div class="review-exp"><strong>詳解：</strong>${c(t.explanation)}</div>`:``}
                </div>
              `),`
              <article class="q-block">
                <div class="q-stem-row"><span class="q-num">${a}.</span>${o?`<span class="q-type-prefix">${o}</span>`:``}${s}</div>
                ${d}
                ${m}
                ${_}
                ${x}
                ${D}
                ${M}
              </article>
            `}).join(``)}`}).join(``),F=b.length===0?``:`
      <section class="appendix-page">
        <h2>英聽播音原文稿（教師／家長專用）</h2>
        ${b.map(e=>`<div class="script-item"><strong>第 ${e.no} 題：</strong>${c(e.text)}</div>`).join(``)}
      </section>
    `,I=[`<span>日期：${_}</span>`,`<span>題數：共 ${l.length} 題</span>`,...y>0?[`<span>作答時間：${y} 分鐘</span>`]:[]],L=f?`<div class="student-info-bar"><span>班級：__________</span><span>座號：______</span><span>姓名：______________</span><span>得分：________</span></div>`:p&&(r?.studentName||r?.className)?`<div class="student-info-bar"><span>班級：${i(r?.className||`__________`)}</span><span>姓名：${i(r?.studentName||`______________`)}</span></div>`:``;return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  ${a}
  <title>${i(m)}${i(g)}</title>
  <style>
    ${M}
    ${s}
  </style>
</head>
<body>
  <header class="exam-header">
    <h1>${i(m)}${i(g)}</h1>
    <div class="exam-submeta">${I.join(``)}</div>
    ${L}
  </header>
  <main>${x}</main>
  ${F}
  <footer style="margin-top:18px;padding-top:8px;border-top:1px solid #cbd5e1;font-size:10px;color:#475569;text-align:center;">© 學得快 StudyHub Taiwan｜本試卷／講義為系統依 108 課綱獨立自編，僅供個人自主學習與學校課堂非營利教學使用，禁止商業轉售；版本名稱僅供章節進度對照，與各出版社無授權或隸屬關係。</footer>
</body>
</html>`}function I(e,{stickyText:t=``,renderRichText:n=null,extraCss:r=``}={}){let o=e=>typeof n==`function`?n(String(e??``)):i(e),s=String(e?.unitName||e?.title||`單元重點筆記`),c=i(new Date().toLocaleDateString(`zh-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`})),l=(e,t)=>{let n=Array.isArray(t)?t.filter(e=>String(e??``).trim()):[];return n.length===0?``:`
      <section class="note-section">
        <h2>${i(e)}</h2>
        <ul class="note-list">
          ${n.map(e=>`<li>${o(e)}</li>`).join(``)}
        </ul>
      </section>
    `},u=l(`核心公式與關鍵式`,e?.keyFormulas),d=l(`必考核心觀念`,e?.coreConcepts),f=l(`常見陷阱與易錯提醒`,e?.examTraps),p=String(e?.mnemonics||``).trim()?`
      <section class="note-section">
        <h2>記憶口訣</h2>
        <div class="note-box">${o(e.mnemonics)}</div>
      </section>
    `:``,m=String(t||``).trim()?`
      <section class="note-section">
        <h2>個人便利貼筆記</h2>
        <div class="note-box sticky-box">${o(t)}</div>
      </section>
    `:``,h=[e?.subjectName||e?.subjectId?`科目：${i(e.subjectName||e.subjectId)}`:``,e?.gradeName||e?.gradeId?`年段：${i(e.gradeName||e.gradeId)}`:``,`列印日期：${c}`].filter(Boolean);return`<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="UTF-8" />
  ${a}
  <title>${i(s)} — 重點講義</title>
  <style>
    ${M}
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
    ${r}
  </style>
</head>
<body>
  <header class="exam-header">
    <h1>${i(s)}</h1>
    <div class="exam-submeta">${h.map(e=>`<span>${e}</span>`).join(``)}</div>
  </header>
  <main>
    ${u}
    ${d}
    ${f}
    ${p}
    ${m}
  </main>
  <footer style="margin-top:18px;padding-top:8px;border-top:1px solid #cbd5e1;font-size:10px;color:#475569;text-align:center;">© 學得快 StudyHub Taiwan｜本試卷／講義為系統依 108 課綱獨立自編，僅供個人自主學習與學校課堂非營利教學使用，禁止商業轉售；版本名稱僅供章節進度對照，與各出版社無授權或隸屬關係。</footer>
</body>
</html>`}function L(e,t=`studyhub-exam`){if(typeof document>`u`)return!1;let n=g(e),r=String(t||`studyhub-exam`).replace(/[\\/:*?"<>|]+/g,`_`).trim()||`studyhub-exam`,i=new Blob([n],{type:`text/html;charset=utf-8`}),a=URL.createObjectURL(i),o=document.createElement(`a`);return o.href=a,o.download=r.endsWith(`.html`)?r:`${r}.html`,document.body.appendChild(o),o.click(),document.body.removeChild(o),setTimeout(()=>URL.revokeObjectURL(a),1e3),!0}function R(e,t=`studyhub-exam`){if(typeof document>`u`||!document.body)return!1;let n=document.getElementById(`studyhub-print-preview-overlay`);n&&n.remove();let r=document.createElement(`div`);r.id=`studyhub-print-preview-overlay`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.style.cssText=`position:fixed;inset:0;z-index:99999;background:#ffffff;display:flex;flex-direction:column;`;let i=document.createElement(`div`);i.style.cssText=`display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;border-bottom:2px solid #0f172a;background:#f8fafc;flex-shrink:0;`;let a=(e,t=!1)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.style.cssText=t?`padding:8px 14px;border:2px solid #0f172a;background:#0f172a;color:#ffffff;font-weight:800;font-size:13px;border-radius:8px;cursor:pointer;`:`padding:8px 14px;border:2px solid #0f172a;background:#ffffff;color:#0f172a;font-weight:800;font-size:13px;border-radius:8px;cursor:pointer;`,n},o=a(`🖨️ 呼叫系統列印`,!0),s=a(`💾 下載考卷 HTML（外部瀏覽器存 PDF）`,!1),c=a(`關閉`,!1);c.style.marginLeft=`auto`;let l=g(e),u=document.createElement(`iframe`);u.title=String(t||`考卷預覽`),u.setAttribute(`sandbox`,`allow-same-origin allow-modals`),u.style.cssText=`flex:1;width:100%;border:0;background:#ffffff;`,u.srcdoc=l;let d=e=>{e.key===`Escape`&&f()},f=()=>{document.removeEventListener(`keydown`,d);try{r.remove()}catch{}};return o.onclick=()=>{try{u.contentWindow?.focus(),u.contentWindow?.print()}catch{L(l,t)}},s.onclick=()=>{L(l,t)},c.onclick=f,document.addEventListener(`keydown`,d),i.appendChild(o),i.appendChild(s),i.appendChild(c),r.appendChild(i),r.appendChild(u),document.body.appendChild(r),!0}function z(e,t=`studyhub-exam`){if(typeof window>`u`||typeof document>`u`)return!1;if(b())return R(e,t);let n=null;try{n=window.open(``,`_blank`)}catch{n=null}if(!n)return R(e,t);try{n.opener=null}catch{}try{let t=g(e);n.document.open(),n.document.write(t),n.document.close();let r=()=>{try{n.focus(),n.print()}catch{}};try{n.document.querySelectorAll(`.print-btn, [data-print-trigger]`).forEach(e=>{e.addEventListener(`click`,r)})}catch{}let i=n.document.fonts&&typeof n.document.fonts.ready?.then==`function`?n.document.fonts.ready:Promise.resolve(),a=!1,o=()=>{a||(a=!0,setTimeout(r,80))};return i.then(o,o),setTimeout(o,500),!0}catch{try{n.close()}catch{}return R(e,t)}}export{i as a,y as c,D as d,C as f,h as g,v as h,S as i,w as l,O as m,M as n,n as o,z as p,_ as r,T as s,a as t,E as u};