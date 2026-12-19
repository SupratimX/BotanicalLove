const $ = (id) => document.getElementById(id);

export function buildLog() {
  // Terminal log removed for an original editorial gallery UI
}

export function updateUI(t, snap, duration, extra) {
  const sentEl = $("sent");
  const langsEl = $("langs");
  const timerEl = $("timer");
  const progressEl = $("progress");
  const quoteEl = $("quote");
  const spotEl = $("spot");
  const phaseEl = $("phaseLabel");

  if (sentEl) sentEl.textContent = snap.sentenceCount.toLocaleString("en-US");
  if (langsEl) langsEl.textContent = String(snap.languageCount);
  if (phaseEl && snap.activePhase) {
    phaseEl.textContent = t >= duration ? "EXPLORE" : snap.activePhase.toUpperCase();
  }

  const s = Math.floor(Math.min(t, duration));
  if (timerEl) timerEl.textContent = `00:${String(s).padStart(2, "0")}`;
  if (progressEl) progressEl.style.width = `${Math.min(100, (t / duration) * 100)}%`;

  if (quoteEl) {
    const q = extra.quote;
    quoteEl.style.opacity = q.toFixed(3);
    quoteEl.style.transform = `translateY(${(1 - q) * 8}px)`;
  }

  if (spotEl) {
    if (extra.spot && extra.spot.alpha > 0.001) {
      if ($("spotLang").textContent !== extra.spot.name) {
        $("spotLang").textContent = extra.spot.name;
        $("spotNative").textContent = extra.spot.phrase;
        $("spotNative").style.fontFamily = extra.spot.fontFamily;
        $("spotNative").dir = extra.spot.rtl ? "rtl" : "ltr";
      }
      spotEl.style.opacity = extra.spot.alpha.toFixed(3);
      spotEl.style.transform = `translateY(${(1 - extra.spot.alpha) * 10}px)`;
    } else {
      spotEl.style.opacity = "0";
    }
  }
}
