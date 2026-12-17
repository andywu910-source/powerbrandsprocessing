"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";

const ageListeners = new Set<() => void>();

function subscribeAge(listener: () => void) {
  ageListeners.add(listener);
  return () => ageListeners.delete(listener);
}

function readAgeVerified() {
  try {
    return window.localStorage.getItem(site.ageStorageKey) === "yes";
  } catch {
    return false;
  }
}

function publishAge() {
  ageListeners.forEach((listener) => listener());
}

export function AgeGate({ children }: { children: React.ReactNode }) {
  const verified = useSyncExternalStore(subscribeAge, readAgeVerified, () => false);
  const [dismissed, setDismissed] = useState(false);
  const [declined, setDeclined] = useState(false);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const open = !verified && !dismissed;

  useEffect(() => {
    if (open && !declined) confirmRef.current?.focus();
  }, [open, declined]);

  function confirm() {
    try {
      window.localStorage.setItem(site.ageStorageKey, "yes");
    } catch {
      /* still let them through for this view */
    }
    publishAge();
    setDismissed(true);
  }

  return (
    <>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cream px-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="w-full max-w-md text-center">
            <div className="mx-auto mb-8 h-px w-16 bg-gold" />
            <Image
              src="/images/powerbrands-lockup.png"
              alt="Powerbrands. New York Processing."
              width={756}
              height={674}
              priority
              className="mx-auto h-auto w-52"
              style={{ width: "13rem", height: "auto" }}
            />
            {declined ? (
              <div className="mt-8">
                <h1 id={titleId} className="font-serif text-3xl text-forest">
                  This site is for adults 21 and older.
                </h1>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Powerbrands processes cannabis for licensed New York
                  businesses. You can return when you are of age.
                </p>
              </div>
            ) : (
              <div className="mt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
                  New York · Adult use
                </p>
                <h1
                  id={titleId}
                  className="mt-3 font-serif text-4xl leading-tight text-forest"
                >
                  Confirm you are 21 or older.
                </h1>
                <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-muted">
                  This facility serves licensed cannabis businesses. Entry is
                  limited to visitors 21 and over.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <button
                    ref={confirmRef}
                    type="button"
                    onClick={confirm}
                    className="bg-forest px-5 py-3 text-sm font-medium tracking-wide text-cream transition hover:bg-forest-deep"
                  >
                    I am 21 or older
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeclined(true)}
                    className="border border-stone px-5 py-3 text-sm text-muted transition hover:border-forest hover:text-forest"
                  >
                    I am under 21
                  </button>
                </div>
              </div>
            )}
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Cannacure NY INC · {site.dba}
            </p>
          </div>
        </div>
      ) : null}
      <div inert={open ? true : undefined} aria-hidden={open || undefined}>
        {children}
      </div>
    </>
  );
}
