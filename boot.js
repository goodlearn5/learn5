(function () {
  // W3C Trusted Types 預設政策：於瀏覽器引擎層阻擋未授權動態腳本 URL 與高風險 HTML 注入
  try {
    if (window.trustedTypes && !window.trustedTypes.defaultPolicy) {
      var TRUSTED_SCRIPT_ORIGINS = [
        'https://goodlearn5.github.io',
        'https://apis.google.com',
        'https://accounts.google.com',
        'https://static.line-scdn.net',
        'https://liffsdk.line-scdn.net',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:4173',
        'http://127.0.0.1:4173'
      ];
      window.trustedTypes.createPolicy('default', {
        createScriptURL: function (input) {
          var s = String(input || '').trim();
          if (
            s.indexOf('./') === 0 ||
            (s.indexOf('/') === 0 && s.indexOf('//') !== 0) ||
            s.indexOf('blob:') === 0
          ) {
            return s;
          }
          var parsed = new URL(s, window.location.origin);
          if (parsed.origin === window.location.origin || TRUSTED_SCRIPT_ORIGINS.indexOf(parsed.origin) !== -1) {
            return s;
          }
          throw new TypeError('TrustedTypes blocked untrusted script URL: ' + parsed.origin);
        },
        createHTML: function (input) {
          return String(input || '')
            .replace(/<(script|iframe|object|embed)\b[\s\S]*?<\/\1>/gi, '')
            .replace(/<(script|iframe|object|embed)\b[^>]*\/?>/gi, '')
            .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
            .replace(/(href|src|xlink:href)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi, '$1=$2#$2');
        },
        createScript: function (input) {
          return String(input || '');
        }
      });
    }
  } catch (_) {}

  try {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      window.__shDeferredInstallPrompt = e;
    });
    if ('serviceWorker' in navigator && !window.ReactNativeWebView) {
      window.addEventListener('load', function () {
        var notifySwUpdate = function (reg) {
          try {
            window.dispatchEvent(new CustomEvent('STUDYHUB_SW_UPDATE_READY', { detail: { registration: reg } }));
          } catch (_) {}
        };
        navigator.serviceWorker
          .register('./sw.js')
          .then(function (reg) {
            if (!reg) return;
            if (reg.waiting && navigator.serviceWorker.controller) {
              notifySwUpdate(reg);
            }
            reg.addEventListener('updatefound', function () {
              var installing = reg.installing;
              if (!installing) return;
              installing.addEventListener('statechange', function () {
                if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                  notifySwUpdate(reg);
                }
              });
            });
          })
          .catch(function () {});
      });
    }
  } catch (_) {}

  // URL 清理守衛：保留 LINE 內建瀏覽器原生環境
  try {
    sessionStorage.removeItem('__sh_last_redirect__');
    sessionStorage.removeItem('__sh_redirect_count__');
    if (window.location.search) {
      var u = new URL(window.location.href);
      if (u.searchParams.has('clean') || u.searchParams.has('v')) {
        u.searchParams.delete('clean');
        u.searchParams.delete('v');
        var cleanUrl = u.pathname + (u.search || '') + (u.hash || '');
        window.history.replaceState(null, '', cleanUrl);
      }
    }
  } catch (_) {}

  // 非阻塞載入 Google Fonts（取代 inline onload="this.media='all'"）
  function enableGoogleFonts() {
    try {
      var fontLink = document.getElementById('google-fonts-css');
      if (!fontLink) return;
      if (fontLink.sheet) {
        fontLink.media = 'all';
      } else {
        fontLink.addEventListener(
          'load',
          function () {
            fontLink.media = 'all';
          },
          { once: true }
        );
      }
    } catch (_) {}
  }

  // Boot Logo fallback（取代 inline onerror）
  function attachBootLogoFallback() {
    try {
      var img = document.getElementById('boot-logo-img');
      if (!img) return;
      img.addEventListener(
        'error',
        function () {
          if (!img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = './logo.jpg';
          }
        },
        { once: true }
      );
    } catch (_) {}
  }

  enableGoogleFonts();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      enableGoogleFonts();
      attachBootLogoFallback();
    });
  } else {
    attachBootLogoFallback();
  }

  // 全局白屏監控救生圈：漸進式載入提示與極端網路救援
  setTimeout(function () {
    try {
      var statusEl = document.getElementById('boot-status-text');
      if (statusEl && document.querySelector('[data-app-boot-screen]')) {
        statusEl.textContent = '🌱 行動網路連線稍慢，正在加速載入題庫系統，請稍候...';
        statusEl.style.color = '#ef8354';
      }
    } catch (_) {}
  }, 6000);

  setTimeout(function () {
    try {
      var actionsEl = document.getElementById('boot-timeout-actions');
      var statusEl = document.getElementById('boot-status-text');
      if (actionsEl && document.querySelector('[data-app-boot-screen]')) {
        if (statusEl) {
          statusEl.textContent = '連線時間較長，若畫面持續停滯，可嘗試重新整理：';
          statusEl.style.color = '#78818a';
        }
        actionsEl.style.display = 'flex';
        actionsEl.style.flexDirection = 'column';
        actionsEl.style.alignItems = 'center';
        actionsEl.style.gap = '8px';
        actionsEl.textContent = '';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = '🔄 重新整理頁面';
        btn.style.cssText =
          'background:#ef8354;color:#fff;border:2px solid #17324d;border-radius:10px;padding:8px 20px;font-weight:800;font-size:0.88rem;cursor:pointer;box-shadow:3px 3px 0 #17324d;';
        btn.addEventListener('click', function () {
          window.location.reload();
        });

        var tip = document.createElement('div');
        tip.textContent = '或使用右上角「⋯」選擇在 Safari / Chrome 中開啟';
        tip.style.cssText = 'font-size:0.75rem;color:#94a3b8;margin-top:4px;';

        actionsEl.appendChild(btn);
        actionsEl.appendChild(tip);
      }
    } catch (_) {}
  }, 25000);
})();
