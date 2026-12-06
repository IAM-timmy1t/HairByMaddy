'use strict';
(() => {
  const settings = window.HAIR_BY_MADDY || {};
  const book = document.getElementById('live-book');
  try {
    const url = new URL(settings.bookingUrl);
    const host = /^(?:[a-z0-9-]+\.)?square\.site$/i.test(url.hostname) ||
      /^(?:[a-z0-9-]+\.)?squareup\.com$/i.test(url.hostname) || url.hostname === 'book.squareup.com';
    if (url.protocol === 'https:' && host && !url.username && !url.password && !url.port && (url.pathname !== '/' || /^[a-z0-9-]+\.square\.site$/i.test(url.hostname))) {
      book.href = url.href;
      book.hidden = false;
      document.getElementById('book-status').textContent = 'Check current availability';
      document.getElementById('book-copy').textContent = 'Choose your service and time in Maddy’s Square booking page. Check the price, deposit and cancellation terms before confirming.';
      document.getElementById('instagram-book').hidden = true;
    }
  } catch (_) { /* fail closed until a valid booking URL is configured */ }
  const gallery = document.getElementById('real-gallery');
  (Array.isArray(settings.media) ? settings.media : []).forEach(({src, poster, alt, caption} = {}) => {
    if (typeof src !== 'string' || !/^media\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp|avif|mp4|webm)$/i.test(src) || !alt) return;
    const video = /\.(?:mp4|webm)$/i.test(src);
    const figure = document.createElement('figure');
    const el = document.createElement(video ? 'video' : 'img');
    el.src = './' + src;
    if (video) {
      el.controls = true; el.preload = 'none'; el.playsInline = true; el.setAttribute('aria-label', alt);
      if (typeof poster === 'string' && /^media\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(poster)) el.poster = './' + poster;
    } else { el.alt = alt; el.loading = 'lazy'; el.decoding = 'async'; }
    const label = document.createElement('figcaption');
    label.textContent = caption || alt;
    figure.append(el, label);
    gallery.append(figure);
  });
  gallery.hidden = gallery.children.length === 0;
})();
