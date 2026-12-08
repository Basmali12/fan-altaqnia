import { episode } from './video.js';

function youtubeId(input) {
  try {
    const url = new URL(input);
    if (url.protocol !== 'https:') return null;
    const path = url.pathname.split('/').filter(Boolean);
    let id = null;
    if (url.hostname === 'youtu.be' && path.length === 1) id = path[0];
    if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
      if (url.pathname === '/watch') id = url.searchParams.get('v');
      if (['shorts', 'live', 'embed'].includes(path[0]) && path.length === 2) id = path[1];
    }
    return /^[\w-]{11}$/.test(id || '') ? id : null;
  } catch {
    return null;
  }
}

const id = youtubeId(episode.url);
if (id) {
  const frame = document.querySelector('#video-frame');
  const link = document.querySelector('#watch-link');
  const title = document.querySelector('#page-title').textContent;
  link.href = 'https://www.youtube.com/watch?v=' + id;
  link.hidden = false;

  const button = document.createElement('button');
  button.className = 'video-play';
  button.type = 'button';
  button.setAttribute('aria-label', 'شغّل الفيديو');
  const cover = document.createElement('img');
  cover.alt = '';
  cover.src = episode.thumbnail || 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  cover.addEventListener('error', () => cover.remove());
  const play = document.createElement('span');
  play.className = 'play-symbol';
  play.setAttribute('aria-hidden', 'true');
  play.textContent = '▶';
  button.append(cover, play);
  frame.append(button);

  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
    player.title = title;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    frame.replaceChildren(player);
    player.focus();
  }, { once: true });
}
