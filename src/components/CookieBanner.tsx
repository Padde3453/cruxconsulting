import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const gpc = () =>
  typeof navigator !== "undefined" &&
  (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

const CookieBanner = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [toggles, setToggles] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });
  const panelRef = useRef<HTMLDivElement>(null);

  const syncToggles = () =>
    setToggles({
      analytics: readChoice("analytics") === "granted",
      advertising: readChoice("advertising") === "granted",
    });

  useEffect(() => {
    void needsAnswer(PURPOSES).then((needed) => needed && setOpen(true));
    const openSettings = () => {
      syncToggles();
      setShowSettings(true);
      setOpen(true);
    };
    window.addEventListener("open-cookie-settings", openSettings);
    const off = onConsentChange(syncToggles);
    return () => {
      window.removeEventListener("open-cookie-settings", openSettings);
      off();
    };
  }, []);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open, showSettings]);

  if (!open) return null;

  const all = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice, advertising: choice });
    setOpen(false);
    setShowSettings(false);
  };
  const save = () => {
    saveChoices({
      analytics: toggles.analytics ? "granted" : "denied",
      advertising: toggles.advertising ? "granted" : "denied",
    });
    setOpen(false);
    setShowSettings(false);
  };
  const privacyBlocked = gpc();

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label={t("cookieBanner.title")}
      className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-xl rounded-2xl border border-gray-700 bg-gray-900/95 p-6 text-white shadow-2xl backdrop-blur-md outline-none sm:left-6 sm:right-auto"
    >
      <h2 className="text-lg font-semibold">{t("cookieBanner.title")}</h2>
      <p className="mt-2 text-base text-gray-400">
        {t("cookieBanner.text")}{" "}
        <Link to="/privacy" className="underline underline-offset-2 hover:text-white">
          {t("cookieBanner.privacy")}
        </Link>
      </p>

      {showSettings && (
        <div className="mt-4 space-y-4">
          {privacyBlocked && <p className="text-sm text-gray-400">{t("cookieBanner.gpc")}</p>}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium">{t("cookieBanner.necessary")}</p>
              <p className="text-sm text-gray-400">{t("cookieBanner.necessaryDesc")}</p>
            </div>
            <span className="shrink-0 text-sm text-gray-400">{t("cookieBanner.alwaysOn")}</span>
          </div>
          {PURPOSES.map((p) => (
            <div key={p} className="flex items-start justify-between gap-4">
              <label htmlFor={`consent-${p}`} className="cursor-pointer">
                <p className="font-medium">{t(`cookieBanner.${p}`)}</p>
                <p className="text-sm text-gray-400">{t(`cookieBanner.${p}Desc`)}</p>
              </label>
              <Switch
                id={`consent-${p}`}
                checked={!privacyBlocked && toggles[p]}
                disabled={privacyBlocked}
                className="data-[state=checked]:bg-[#01937F] data-[state=unchecked]:bg-gray-600"
                onCheckedChange={(v) => setToggles((s) => ({ ...s, [p]: v }))}
              />
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button variant="outline" className="border-gray-600 bg-transparent text-white hover:bg-gray-800 hover:text-white" onClick={() => all("denied")}>{t("cookieBanner.reject")}</Button>
        <Button variant="outline" className="border-gray-600 bg-transparent text-white hover:bg-gray-800 hover:text-white" onClick={() => all("granted")}>{t("cookieBanner.accept")}</Button>
      </div>
      <div className="mt-3 flex justify-center">
        {showSettings ? (
          <Button variant="ghost" size="sm" className="text-gray-300 hover:bg-gray-800 hover:text-white" onClick={save}>{t("cookieBanner.save")}</Button>
        ) : (
          <Button variant="ghost" size="sm" className="text-gray-300 hover:bg-gray-800 hover:text-white" onClick={() => { syncToggles(); setShowSettings(true); }}>
            {t("cookieBanner.settings")}
          </Button>
        )}
      </div>
    </div>
  );
};

export default CookieBanner;
