import { useState } from "react";
import { useCookieConsent } from "../hooks/useCookieConsent";

export default function CookieConsent() {
  const { showBanner, acceptAll, acceptNecessary } = useCookieConsent();
  // 'visible' | 'hiding' | 'hidden'
  const [animState, setAnimState] = useState("visible");

  // Once the banner is dismissed (showBanner becomes false after a choice),
  // trigger the exit animation.
  // We track dismissal via a local flag so we can still render during animation.
  const [dismissed, setDismissed] = useState(false);

  if (!showBanner && !dismissed) return null;

  function handleAcceptAll() {
    setDismissed(true);
    setAnimState("hiding");
    acceptAll();
  }

  function handleAcceptNecessary() {
    setDismissed(true);
    setAnimState("hiding");
    acceptNecessary();
  }

  function handleAnimationEnd() {
    if (animState === "hiding") {
      setAnimState("hidden");
    }
  }

  if (animState === "hidden") return null;

  return (
    <div
      className={`cookie-banner cookie-banner--${animState}`}
      onAnimationEnd={handleAnimationEnd}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie 同意設定"
    >
      <div className="cookie-banner__inner">
        <div className="cookie-banner__content">
          <p className="cookie-banner__title">
            🍪 我們使用 Cookie 改善您的體驗
          </p>
          <p className="cookie-banner__desc">
            我們使用必要性 Cookie 確保網站正常運作，並使用分析 Cookie
            了解訪客如何與本站互動。您可以查閱我們的{" "}
            <a href="/privacy" className="cookie-banner__link">
              隱私政策
            </a>{" "}
            了解更多。
          </p>
        </div>
        <div className="cookie-banner__actions">
          <button
            className="btn btn--outline cookie-banner__btn-secondary"
            onClick={handleAcceptNecessary}
          >
            僅必要 Cookie
          </button>
          <button
            className="btn btn--primary cookie-banner__btn-primary"
            onClick={handleAcceptAll}
          >
            接受全部 Cookie
          </button>
        </div>
      </div>
    </div>
  );
}
