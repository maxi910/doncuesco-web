/* Don Cuesco: analítica con consentimiento (Google Analytics 4).
 *
 * GA_ID es el ID de medición de Google Analytics 4 (empieza con G-). Es público por
 * diseño: Google lo muestra en el código de cualquier web, no es un secreto ni una clave.
 * Mientras esté vacío no se carga Google Analytics ni se muestra el aviso de cookies.
 *
 * Nada de Google se descarga hasta que la persona acepta. Si rechaza, no se carga.
 * La elección se guarda en el navegador (localStorage, clave "dc-cookies") y se puede
 * cambiar con el botón "Preferencias de cookies" del pie de página.
 */
(function () {
  var GA_ID = 'G-9NDVRDGPSJ';
  var CLAVE = 'dc-cookies';
  var valido = /^G-[A-Z0-9]+$/.test(GA_ID);
  var cargado = false;

  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }

  function cargarGA() {
    if (!valido || cargado) return;
    cargado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function borrarCookiesGA() {
    var dominio = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        document.cookie = n + '=; Max-Age=0; path=/; domain=.' + dominio;
        document.cookie = n + '=; Max-Age=0; path=/';
      }
    });
  }

  // Eventos de la página (WhatsApp, correo, formulario). Solo se envían si hubo consentimiento.
  window.dcEvento = function (nombre, datos) {
    if (cargado && window.gtag) window.gtag('event', nombre, datos || {});
  };

  if (!valido) return;

  var estilo = document.createElement('style');
  estilo.textContent =
    '.cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:560px;margin-inline:auto;' +
    'background:#fff9ee;color:#1e1b16;border:3px solid #1e1b16;border-radius:18px;box-shadow:6px 6px 0 #1e1b16;' +
    'padding:18px 20px;display:flex;flex-direction:column;gap:14px;font:16px/1.5 Rubik,system-ui,sans-serif}' +
    '.cookies[hidden]{display:none}.cookies a{color:#1f5c36}' +
    '.cookies .b{display:flex;flex-wrap:wrap;gap:12px}' +
    '.cookies button{font:inherit;font-weight:700;cursor:pointer;min-height:48px;border:3px solid #1e1b16;border-radius:14px;' +
    'box-shadow:4px 4px 0 #1e1b16;padding:10px 20px;background:#1f5c36;color:#fff9ee}' +
    '.cookies button.alt{background:#f4b63a;color:#1e1b16}' +
    '.cookies button:focus-visible{outline:3px solid #e4572e;outline-offset:3px}';
  document.head.appendChild(estilo);

  var aviso = document.createElement('div');
  aviso.className = 'cookies';
  aviso.setAttribute('role', 'region');
  aviso.setAttribute('aria-label', 'Aviso de cookies');
  aviso.hidden = true;
  aviso.innerHTML =
    '<p><strong>¿Nos dejas medir las visitas?</strong> Usamos Google Analytics para saber cómo llegas a la web ' +
    'y mejorarla. Sus cookies solo se activan si aceptas. <a href="/privacidad.html#cookies">Más información</a></p>' +
    '<div class="b"><button type="button" data-consent="granted">Aceptar</button>' +
    '<button type="button" class="alt" data-consent="denied">Rechazar</button></div>';
  document.body.appendChild(aviso);

  aviso.addEventListener('click', function (e) {
    var b = e.target.closest('[data-consent]');
    if (!b) return;
    var v = b.getAttribute('data-consent');
    guardar(v);
    aviso.hidden = true;
    if (v === 'granted') cargarGA();
    else if (cargado) { window.gtag('consent', 'update', { analytics_storage: 'denied' }); borrarCookiesGA(); }
  });

  var pref = document.getElementById('cookies-pref');
  if (pref) {
    pref.hidden = false;
    pref.addEventListener('click', function () { aviso.hidden = false; aviso.querySelector('button').focus(); });
  }

  var elegido = leer();
  if (elegido === 'granted') cargarGA();
  else if (!elegido) aviso.hidden = false;
})();
