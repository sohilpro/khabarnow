"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getServerSnapshot = () => "";

const fullDate = () =>
  new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "full" }).format(
    new Date(),
  );

const year = () =>
  new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(
    new Date(),
  );

export function PersianDate({ className }: { className?: string }) {
  const text = useSyncExternalStore(subscribe, fullDate, getServerSnapshot);
  return (
    <span className={className} suppressHydrationWarning>
      {text || "\u00A0"}
    </span>
  );
}

export function PersianYear() {
  const text = useSyncExternalStore(subscribe, year, getServerSnapshot);
  return <span suppressHydrationWarning>{text}</span>;
}