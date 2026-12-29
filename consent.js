/* Enblissed: zgoda na cookies + Google Analytics 4 + tag Google Ads + pomiar kliknięć w WhatsApp i telefon.
   Tag Google ładuje się dopiero po kliknięciu "Akceptuję" (bez zgody nic nie trafia do Google). */
(function () {
  var GA = 'G-ZRNZ61JLWZ';       // Google Analytics 4 (konto Enblissed, strumień enblissed.com)
  var AW = 'AW-18459692772';
  var LABEL_WA = 'AW-18459692772/U9ztCPz1kc0dEOSdouJE';   // Kontakt WhatsApp (klik)
  var LABEL_TEL = 'AW-18459692772/2YuECP_1kc0dEOSdouJE';  // Kontakt telefon (klik)
  var LABEL_FORM = 'AW-18459692772/mL9ZCJa9os0dEOSdouJE'; // Formularz check (dziekuje)
  var KEY = 'enb_consent_v2';    // v2: zgoda obejmuje też Google Analytics, więc baner pokazuje się ponownie

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
  });

  var loaded = false;
  function loadTag() {
    if (loaded) return; loaded = true;
    gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW;
    document.head.appendChild(s);
    gtag('js', new Date());
    if (GA.indexOf('XXXX') < 0) gtag('config', GA);
    gtag('config', AW);
    if (location.pathname.indexOf('/check/dziekuje') === 0) {
      gtag('event', 'conversion', { send_to: LABEL_FORM });
      gtag('event', 'generate_lead', { form_name: 'check', lead_source: new URLSearchParams(location.search).get('src') || '(brak)' });
    }
  }

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    text: 'I use Google Analytics and Google Ads cookies to see where visitors come from and which ads bring calls and WhatsApp messages. Nothing is sent to Google unless you agree.',
    yes: 'Accept', no: 'Decline'
  } : {
    text: 'Używam plików cookies Google Analytics i Google Ads, żeby wiedzieć, skąd przychodzą odwiedzający i które reklamy przynoszą telefony i wiadomości na WhatsApp. Bez Twojej zgody nic nie trafia do Google.',
    yes: 'Akceptuję', no: 'Odrzucam'
  };

  function banner() {
    if (document.getElementById('enb-consent')) return;
    var b = document.createElement('div');
    b.id = 'enb-consent';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookies');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:560px;margin:0 auto;' +
      'background:#fff;color:#101010;border-top:4px solid #4FB39A;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.18);' +
      'padding:14px 16px;font:14px/1.45 Inter,Arial,sans-serif';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 0 10px';
    p.textContent = T.text;
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;justify-content:flex-end';
    function btn(label, primary, fn) {
      var x = document.createElement('button');
      x.type = 'button'; x.textContent = label;
      x.style.cssText = 'cursor:pointer;border-radius:8px;padding:8px 16px;font:600 14px Inter,Arial,sans-serif;' +
        (primary ? 'background:#1E5163;color:#fff;border:1px solid #1E5163' : 'background:#fff;color:#1E5163;border:1px solid #1E5163');
      x.addEventListener('click', fn);
      return x;
    }
    row.appendChild(btn(T.no, false, function () { setChoice('denied'); b.remove(); }));
    row.appendChild(btn(T.yes, true, function () { setChoice('granted'); b.remove(); loadTag(); }));
    b.appendChild(p); b.appendChild(row);
    document.body.appendChild(b);
  }

  // Link w stopce może otworzyć baner ponownie: <a href="#" onclick="enbCookieSettings();return false">Cookies</a>
  window.enbCookieSettings = function () { banner(); };

  document.addEventListener('click', function (e) {
    if (!loaded || !e.target.closest) return;
    var a = e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/wa\.me|whatsapp/i.test(h)) { gtag('event', 'conversion', { send_to: LABEL_WA, transport_type: 'beacon' }); gtag('event', 'contact_click', { method: 'whatsapp', transport_type: 'beacon' }); }
    else if (/^tel:/i.test(h)) { gtag('event', 'conversion', { send_to: LABEL_TEL, transport_type: 'beacon' }); gtag('event', 'contact_click', { method: 'phone', transport_type: 'beacon' }); }
  }, true);

  function start() {
    var c = getChoice();
    if (c === 'granted') loadTag();
    else if (c !== 'denied') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
