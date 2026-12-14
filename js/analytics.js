// PostHog analytics. Loads the PostHog script once, then exposes track() for custom events.
// Set POSTHOG_KEY (Project API key, starts with "phc_") and POSTHOG_HOST (us or eu) below. With no key nothing loads.
// Do not send email addresses or other personal data in event properties.
const POSTHOG_KEY = 'phc_qk29WDvZqSjgVm2YeANN3mhkZoQc7UbbnLv689zjR9rF';
const APP = 'Whisperly'; // sent with every event so several sites can share one PostHog project
const POSTHOG_HOST = 'https://us.i.posthog.com'; // EU projects: https://eu.i.posthog.com

let ready = false;
if (POSTHOG_KEY && !navigator.doNotTrack?.match(/^1$/)) {
  // Official PostHog loader snippet, trimmed. It queues calls until array.js has downloaded.
  !function (t, e) { var o, n, p, r; e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) { function g(t, e) { var o = e.split('.'); 2 == o.length && (t = t[o[0]], e = o[1]), t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; } (p = t.createElement('script')).type = 'text/javascript'; p.crossOrigin = 'anonymous'; p.async = !0; p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js'; (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r); var u = e; for (void 0 !== a ? u = e[a] = [] : a = 'posthog', u.people = u.people || [], u.toString = function (t) { var e = 'posthog'; return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e; }, u.people.toString = function () { return u.toString(1) + '.people (stub)'; }, o = 'init capture register register_once unregister opt_out_capturing opt_in_capturing reset identify'.split(' '), n = 0; n < o.length; n++)g(u, o[n]); e._i.push([i, s, a]); }, e.__SV = 1); }(document, window.posthog || []);
  window.posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: 'identified_only', // anonymous visitors do not create person profiles
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
  });
  window.posthog.register({ app: APP });
  ready = true;
}

export const track = (event, props = {}) => {
  if (ready) window.posthog.capture(event, props);
};

// Which sections visitors actually reach. Fires once per section per page view.
export const trackSections = () => {
  if (!ready) return;
  const seen = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || seen.has(e.target.id)) return;
    seen.add(e.target.id);
    track('section_viewed', { section: e.target.id });
  }), { threshold: 0.4 });
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
};
