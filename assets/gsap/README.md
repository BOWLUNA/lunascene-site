GSAP 3.15.1 — bundled locally, not loaded from a CDN

Files in this directory come from the official GSAP distribution
(https://gsap.com) and are served from this site so the page works
without any third-party script host:

  gsap.min.js            GSAP core
  ScrollTrigger.min.js   scroll-linked animation (parallax, reveal, pinning)
  ScrollToPlugin.min.js  in-page smooth scrolling
  horizontal-loop.js     the official seamlessLoop helper, adapted to ES modules

Licence: GSAP is free to use, including in commercial projects, under the
standard "no charge" licence published by Webflow/GreenSock. See
https://gsap.com/licensing/ — the full text ships with the package headers.

Upgrade: replace the three .min.js files with a newer official build and keep
the version line in this file in step.
