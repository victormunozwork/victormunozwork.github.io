(() => {
  const measurementId = 'G-J7QBG5107W';
  const preferenceKey = 'vm-analytics-consent-v1';
  const disableKey = 'ga-disable-' + measurementId;
  const settings = document.querySelector('[data-analytics-settings]');
  if (!settings || settings.childElementCount) return;

  const spanish = /^es(?:-|$)/i.test(document.documentElement.lang);
  const copy = spanish ? {
    title: 'Preferencias de cookies',
    heading: 'Ayúdame a mejorar',
    description: 'Me da curiosidad saber qué te trae por aquí y qué te resulta útil. Con tu permiso, Google Analytics usa cookies para ayudarme a entender cómo se usa este sitio, mejorar la experiencia y orientar mi trabajo.',
    preferences: 'Puedes cambiar tus preferencias en cualquier momento.',
    privacy: 'Cómo utiliza Google estos datos',
    allow: 'Permitir analítica',
    deny: 'Rechazar analítica',
    allowed: 'Analítica permitida.',
    denied: 'Analítica desactivada.',
  } : {
    title: 'Cookie settings',
    heading: 'Help me improve',
    description: "I'm curious about what brings you here and what you find useful. With your permission, Google Analytics uses cookies to help me understand how people use this website, improve the experience, and shape the work I do.",
    preferences: 'You can change your preferences at any time.',
    privacy: 'How Google uses this data',
    allow: 'Allow analytics',
    deny: 'Decline analytics',
    allowed: 'Analytics allowed.',
    denied: 'Analytics off.',
  };

  const production = location.origin === 'https://victormunozwork.github.io';
  const deniedConsent = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  const disableAdvertising = {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  };
  let configured = false;
  let preference;
  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    // Without storage, the visitor can still choose for this page.
  }

  function applyConsent(choice) {
    if (!production) return;

    const allowed = choice === 'granted';
    window[disableKey] = !allowed;
    if (!allowed) {
      if (configured) window.gtag('consent', 'update', deniedConsent);
      // Remove this stream's first-party cookies when consent is withdrawn.
      for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
      }
      return;
    }

    if (!configured) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', deniedConsent);
    }
    window.gtag('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });
    if (configured) return;

    configured = true;
    window.gtag('js', new Date());
    window.gtag('config', measurementId, disableAdvertising);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  // All interpolated strings come from the fixed translations above.
  settings.innerHTML = `<button class="analytics-settings-link" type="button" aria-haspopup="dialog">${copy.title}</button>
  <dialog class="analytics-settings" aria-labelledby="analytics-settings-title">
    <h2 id="analytics-settings-title" tabindex="-1" autofocus>${copy.heading}</h2>
    <p>${copy.description}</p>
    <p>${copy.preferences}</p>
    <p><a href="https://policies.google.com/technologies/partner-sites${spanish ? '?hl=es' : ''}">${copy.privacy}</a></p>
    <div class="analytics-actions">
      <button class="button secondary" type="button" value="granted">${copy.allow}</button>
      <button class="button secondary" type="button" value="denied">${copy.deny}</button>
    </div>
    <p role="status"></p>
  </dialog>`;
  const trigger = settings.firstElementChild;
  const panel = settings.querySelector('dialog');
  const status = panel.querySelector('[role="status"]');

  function showChoice(choice) {
    status.textContent = choice === 'granted' ? copy.allowed : choice === 'denied' ? copy.denied : '';
  }

  trigger.addEventListener('click', () => panel.showModal());
  showChoice(preference);
  if (preference === 'granted' || preference === 'denied') {
    applyConsent(preference);
  } else {
    panel.showModal();
  }

  for (const button of panel.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      panel.close();
      if (preference === button.value) return;
      preference = button.value;
      try {
        localStorage.setItem(preferenceKey, preference);
      } catch {
        // The current page still respects the choice.
      }
      applyConsent(preference);
      showChoice(preference);
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    preference = event.newValue;
    applyConsent(preference);
    showChoice(preference);
    if (panel.open && (preference === 'granted' || preference === 'denied')) panel.close();
  });
})();
