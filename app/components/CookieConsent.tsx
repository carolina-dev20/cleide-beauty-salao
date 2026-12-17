"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

import {
  CONSENT_EVENT,
  CONSENT_KEY,
  OPEN_PRIVACY_EVENT,
  saveConsent,
  type ConsentChoice,
} from "./privacy";

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getNeedsConsentSnapshot(): boolean {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved !== "accepted" && saved !== "rejected";
  } catch {
    return true;
  }
}

function getServerConsentSnapshot(): boolean {
  return false;
}

export default function CookieConsent() {
  const needsConsent = useSyncExternalStore(
    subscribeConsent,
    getNeedsConsentSnapshot,
    getServerConsentSnapshot
  );
  const [manuallyOpened, setManuallyOpened] = useState(false);

  useEffect(() => {
    const openSettings = () => setManuallyOpened(true);
    window.addEventListener(OPEN_PRIVACY_EVENT, openSettings);
    return () => {
      window.removeEventListener(OPEN_PRIVACY_EVENT, openSettings);
    };
  }, []);

  const visible = needsConsent || manuallyOpened;

  function handleChoice(choice: ConsentChoice) {
    let previous: string | null = null;
    try {
      previous = localStorage.getItem(CONSENT_KEY);
    } catch {
      previous = null;
    }

    saveConsent(choice);
    setManuallyOpened(false);

    if (previous === "accepted" && choice === "rejected") {
      window.location.reload();
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Preferências de cookies"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-[#DFD3C5] bg-[#FFFCF9]/95 p-5 text-[#1C1C1C] shadow-[0_20px_50px_rgba(38,27,18,0.16)] backdrop-blur-lg"
        >
          <h2 className="mb-2 text-base font-semibold tracking-tight text-[#1C1C1C]">
            Sua privacidade importa
          </h2>

          <p className="mb-4 text-sm leading-relaxed text-[#5E564E]">
            Utilizamos métricas do Google Analytics para entender como nosso
            site é utilizado. Você pode aceitar ou recusar esses cookies. Saiba
            mais em nossa{" "}
            <Link
              href="/politica-de-privacidade"
              className="text-[#8A6748] underline underline-offset-4 hover:text-[#6F5037]"
            >
              Política de Privacidade
            </Link>
            .
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="cursor-pointer rounded-full border border-[#D8CBC0] px-5 py-2 text-sm text-[#493B30] transition-colors hover:border-[#8A6748]"
            >
              Recusar
            </button>

            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="cursor-pointer rounded-full bg-[#1C1C1C] px-5 py-2 text-sm text-white transition-colors hover:bg-[#8A6748]"
            >
              Aceitar métricas
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
