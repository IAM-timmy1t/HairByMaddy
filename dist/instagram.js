'use strict';
(() => {
  const button = document.getElementById('load-ig');
  const target = document.getElementById('ig-frame');
  const note = document.getElementById('ig-note');
  if (!button || !target || !note) return;
  const profile = 'https://www.instagram.com/__hairbymaddy/';
  const configured = window.HAIR_BY_MADDY?.instagramPosts;
  const verifiedFormats = (Array.isArray(configured) ? configured : []).flatMap(value => {
    try {
      const u = new URL(value);
      const match = /^\/(p|reel)\/([A-Za-z0-9_-]+)\/?$/.exec(u.pathname);
      if (u.protocol === 'https:' && ['www.instagram.com','instagram.com'].includes(u.hostname) &&
          !u.username && !u.password && !u.port && match) {
        return [`https://www.instagram.com/${match[1]}/${match[2]}/`];
      }
    } catch (_) { /* ignore invalid links */ }
    return [];
  });
  const feeds = [...new Set(verifiedFormats)].slice(0,6);
  function iframe(feed,title) {
    const frame = document.createElement('iframe');
    frame.src = feed + 'embed/';
    frame.title = title;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer';
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation');
    frame.setAttribute('allow','encrypted-media; fullscreen');
    frame.setAttribute('allowfullscreen','');
    return frame;
  }
  function appendGroup(title,list,slug) {
    if (!list.length) return;
    const section = document.createElement('section');
    const label = document.createElement('h3');
    label.textContent = title;
    label.id = 'ig-group-' + slug;
    section.setAttribute('aria-labelledby',label.id);
    const grid = document.createElement('div');
    grid.className = 'ig-cards ig-' + slug;
    list.forEach((feed,index) => {
      const card = document.createElement('article');
      const link = document.createElement('a');
      link.href = feed; link.rel = 'noopener noreferrer'; link.target = '_blank';
      link.textContent = `Open ${slug === 'reels' ? 'reel' : 'post'} ${index + 1} on Instagram`;
      card.append(iframe(feed,`Hair by Maddy Instagram ${slug === 'reels' ? 'reel' : 'post'} ${index + 1}`),link);
      grid.append(card);
    });
    section.append(label,grid);
    target.append(section);
  }
  button.hidden = false;
  button.addEventListener('click', () => {
    const load = target.hidden;
    if (load) {
      if (!feeds.length) {
        const surface = document.createElement('div');
        surface.className = 'ig-profile';
        surface.append(iframe(profile,'Hair by Maddy’s Instagram photos and reels'));
        target.append(surface);
      } else {
        appendGroup('Gallery posts', feeds.filter(f => !f.includes('/reel/')), 'posts');
        appendGroup('Reels', feeds.filter(f => f.includes('/reel/')), 'reels');
      }
    } else target.replaceChildren();
    target.hidden = !load;
    button.setAttribute('aria-expanded', String(load));
    button.textContent = load ? 'Hide Instagram gallery' : 'Load Instagram gallery';
    note.textContent = load ? 'Use Open Instagram if the gallery doesn’t load here.' : 'Loading the gallery connects to Instagram.';
  });
})();
