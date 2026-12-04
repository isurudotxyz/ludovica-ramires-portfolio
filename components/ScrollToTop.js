"use client";

import { useEffect } from "react";

// Entering the Index from another view (e.g. a photo on the homepage) starts at
// the top, so the heading and the selected row are in view. It lives in the
// Index layout, which stays mounted while you switch between projects, so it
// only runs when you arrive.
export default function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return null;
}
