(function () {
  var STORAGE_KEY = 'flashconcursoti_cookie_consent_v1';
  var BANNER_ID = 'fc-static-cookie-banner';

  function getSavedConsent() {
    try {
      var val = window.localStorage.getItem(STORAGE_KEY);
      return val === 'accepted' || val === 'rejected' ? val : null;
    } catch (e) {
      return null;
    }
  }

  function applyConsent(status) {
    var grantState = status === 'accepted' ? 'granted' : 'denied';
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: grantState,
        ad_user_data: grantState,
        ad_personalization: grantState,
        analytics_storage: grantState
      });
    }
  }

  function saveConsent(status) {
    try {
      window.localStorage.setItem(STORAGE_KEY, status);
    } catch (e) {}
    applyConsent(status);
  }

  function injectStyles() {
    if (document.getElementById('fc-cookie-banner-styles')) return;
    var style = document.createElement('style');
    style.id = 'fc-cookie-banner-styles';
    style.textContent =
      '#' + BANNER_ID + '{position:fixed;left:12px;right:12px;bottom:16px;z-index:9999;pointer-events:none;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;}' +
      '#' + BANNER_ID + ' .fc-cb-card{max-width:980px;margin:0 auto;pointer-events:auto;background:rgba(15,23,42,0.96);color:#e2e8f0;border:1px solid #334155;border-radius:16px;padding:16px 18px;box-shadow:0 20px 40px rgba(2,6,23,0.45);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;backdrop-filter:blur(8px);}' +
      '#' + BANNER_ID + ' .fc-cb-text{flex:1 1 320px;min-width:0;}' +
      '#' + BANNER_ID + ' .fc-cb-title{margin:0 0 4px;font-size:14px;font-weight:700;color:#ffffff;line-height:1.35;}' +
      '#' + BANNER_ID + ' .fc-cb-desc{margin:0;font-size:12.5px;color:#cbd5e1;line-height:1.5;}' +
      '#' + BANNER_ID + ' .fc-cb-desc a{color:#818cf8;text-decoration:underline;font-weight:600;}' +
      '#' + BANNER_ID + ' .fc-cb-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}' +
      '#' + BANNER_ID + ' .fc-cb-btn{min-height:44px;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:700;cursor:pointer;border:1px solid transparent;white-space:normal;text-align:center;line-height:1.25;transition:background-color .15s ease;}' +
      '#' + BANNER_ID + ' .fc-cb-reject{background:#1e293b;color:#e2e8f0;border-color:#475569;}' +
      '#' + BANNER_ID + ' .fc-cb-reject:hover{background:#334155;}' +
      '#' + BANNER_ID + ' .fc-cb-accept{background:#4f46e5;color:#ffffff;}' +
      '#' + BANNER_ID + ' .fc-cb-accept:hover{background:#6366f1;}' +
      '@media (max-width:600px){#' + BANNER_ID + '{left:8px;right:8px;bottom:10px;}#' + BANNER_ID + ' .fc-cb-card{padding:14px;}#' + BANNER_ID + ' .fc-cb-text{flex-basis:100%;}#' + BANNER_ID + ' .fc-cb-actions{width:100%;}#' + BANNER_ID + ' .fc-cb-btn{flex:1 1 130px;}}';
    document.head.appendChild(style);
  }

  function removeBanner() {
    var el = document.getElementById(BANNER_ID);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function showBanner() {
    if (document.getElementById(BANNER_ID)) return;
    injectStyles();
    var wrapper = document.createElement('div');
    wrapper.id = BANNER_ID;
    wrapper.setAttribute('role', 'dialog');
    wrapper.setAttribute('aria-live', 'polite');
    wrapper.setAttribute('aria-label', 'Preferências de cookies e privacidade');
    wrapper.innerHTML =
      '<div class="fc-cb-card">' +
      '  <div class="fc-cb-text">' +
      '    <p class="fc-cb-title">Sua privacidade e uso de cookies (LGPD)</p>' +
      '    <p class="fc-cb-desc">Usamos armazenamento essencial para salvar seu progresso, medição agregada de visitas (Google Analytics) e, com sua permissão, cookies de publicidade personalizada (Google AdSense). Você pode alterar sua escolha a qualquer momento. <a href="/privacidade/">Ler Política de Privacidade</a></p>' +
      '  </div>' +
      '  <div class="fc-cb-actions">' +
      '    <button type="button" class="fc-cb-btn fc-cb-reject" data-fc-consent="rejected">Recusar não essenciais</button>' +
      '    <button type="button" class="fc-cb-btn fc-cb-accept" data-fc-consent="accepted">Aceitar todos</button>' +
      '  </div>' +
      '</div>';

    wrapper.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.getAttribute) return;
      var decision = target.getAttribute('data-fc-consent');
      if (decision === 'accepted' || decision === 'rejected') {
        saveConsent(decision);
        removeBanner();
      }
    });

    document.body.appendChild(wrapper);
  }

  function bindTriggers() {
    var triggers = document.querySelectorAll('[data-open-cookie-preferences]');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function (e) {
        e.preventDefault();
        showBanner();
      });
    }
  }

  function syncCurrentYear() {
    var nowYear = new Date().getFullYear();
    var currentNodes = document.querySelectorAll('[data-current-year]');
    for (var i = 0; i < currentNodes.length; i++) {
      var offset = parseInt(currentNodes[i].getAttribute('data-year-offset') || '0', 10);
      var targetYear = isNaN(offset) ? nowYear : nowYear + offset;
      currentNodes[i].textContent = String(targetYear);
    }
  }

  function init() {
    syncCurrentYear();
    bindTriggers();
    var saved = getSavedConsent();
    if (saved) {
      applyConsent(saved);
    } else {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
