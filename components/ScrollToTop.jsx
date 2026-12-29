"use client";

import { useEffect } from "react";

export default function ScrollToTop() {
  useEffect(() => {
    // Instantly scroll to top on route mount without smooth scrolling delay
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  return null;
}
