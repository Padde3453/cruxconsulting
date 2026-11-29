import { canTrack, onConsentChange } from "./consent";

let apolloLoaded = false;

function loadApollo() {
  if (apolloLoaded) return;
  apolloLoaded = true;
  const s = document.createElement("script");
  s.src = `https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=${Math.random().toString(36).substring(7)}`;
  s.async = true;
  s.defer = true;
  s.onload = () => {
    (window as unknown as { trackingFunctions?: { onLoad: (o: { appId: string }) => void } }).trackingFunctions?.onLoad({
      appId: "691d773aec16960011cdf8e6",
    });
  };
  document.head.appendChild(s);
}

/** Apollo doesn't read Google Consent Mode, so it loads only after marketing consent. */
export function initMarketingTags() {
  const check = () => void canTrack("advertising").then((ok) => ok && loadApollo());
  check();
  onConsentChange(check);
}
