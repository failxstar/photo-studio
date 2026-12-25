// Called only after opt-in. Keep configuration as data, not inline script text.
(() => {
  const { ga = "", clarity = "", pixel = "" } = document.currentScript.dataset;
  function load(src) {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }
  if (/^G-[A-Z0-9]+$/i.test(ga)) {
    window.dataLayer ||= [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga, { anonymize_ip: true });
    load(`https://www.googletagmanager.com/gtag/js?id=${ga}`);
  }
  if (/^[a-z0-9]+$/i.test(clarity)) {
    window.clarity ||= function () { (window.clarity.q ||= []).push(arguments); };
    load(`https://www.clarity.ms/tag/${clarity}`);
  }
  if (/^\d+$/.test(pixel)) {
    if (!window.fbq) {
      const fbq = function () {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      };
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      window.fbq = window._fbq = fbq;
      load("https://connect.facebook.net/en_US/fbevents.js");
    }
    window.fbq("init", pixel);
    window.fbq("track", "PageView");
  }
})();
