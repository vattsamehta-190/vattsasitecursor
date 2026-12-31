"use client";

import { useEffect, useState } from "react";

function greetingFor(hour) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
}

function timeAgo(since, now) {
  const minutes = Math.max(0, Math.round((now - since) / 60000));
  if (minutes < 60) return "in the last hour";
  const [count, unit] = minutes < 1440 ? [Math.floor(minutes / 60), "hour"] : [Math.floor(minutes / 1440), "day"];
  return `${count} ${unit}${count === 1 ? "" : "s"} ago`;
}

// The page is built ahead of time, so the visitor's clock is only known once it is open.
function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 60000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  return now;
}

export function Greeting() {
  const now = useNow();
  return <>{now ? greetingFor(now.getHours()) : "Hello"}, I&apos;m Vattsa.</>;
}

export function LastUpdated({ at }) {
  const now = useNow();
  return <>{now && `Last updated ${timeAgo(new Date(at), now)}`}</>;
}
