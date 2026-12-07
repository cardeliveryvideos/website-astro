const preferenceKey = "analytics-consent";
const measurementId = "G-47PBC894Y5";
const containerId = "GTM-TK6J267N";
const loaderOrigin = "https://www.googletagmanager.com";
const browserOptOut =
  navigator.doNotTrack === "1" ||
  navigator.globalPrivacyControl === true;

let preferenceStore;
let analyticsEnabled = false;

try {
  const savedPreference = window.localStorage.getItem(preferenceKey);
  preferenceStore = window.localStorage;
  analyticsEnabled = !browserOptOut && savedPreference === "granted";
} catch {
  // Keep analytics off if the browser disallows storage.
}

if (analyticsEnabled) {
  const dataLayer = (window.dataLayer ??= []);
  function gtag() {
    dataLayer.push(arguments);
  }
  window.gtag = gtag;

  // Queue consent before either Google runtime loads.
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "update", { analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  for (const path of [`/gtag/js?id=${measurementId}`, `/gtm.js?id=${containerId}`]) {
    const script = document.createElement("script");
    script.src = loaderOrigin + path;
    script.async = true;
    document.head.append(script);
  }
}

function showPreference() {
  const preference = document.querySelector("[data-analytics-preference]");
  const toggle = preference?.querySelector("[data-analytics-toggle]");
  const state = toggle?.querySelector("[data-analytics-state]");
  if (!preferenceStore || browserOptOut || !preference || !toggle || !state) return;

  toggle.setAttribute("aria-pressed", String(analyticsEnabled));
  state.textContent = analyticsEnabled ? "On" : "Off";
  preference.hidden = false;
}

function unloadAnalytics() {
  window[`ga-disable-${measurementId}`] = true;
  // Unload the Google runtimes and reapply the stored choice.
  window.location.reload();
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element) || !event.target.closest("[data-analytics-toggle]")) return;
  if (!preferenceStore || browserOptOut) return;

  if (analyticsEnabled) {
    preferenceStore.removeItem(preferenceKey);
    unloadAnalytics();
  } else {
    try {
      preferenceStore.setItem(preferenceKey, "granted");
      window.location.reload();
    } catch {
      // A failed write does not grant consent.
    }
  }
});

window.addEventListener("storage", (event) => {
  if (analyticsEnabled && (event.key === preferenceKey || event.key === null) && event.newValue !== "granted") {
    unloadAnalytics();
  }
});

showPreference();
document.addEventListener("astro:page-load", showPreference);
