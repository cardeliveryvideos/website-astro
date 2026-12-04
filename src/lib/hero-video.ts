document.addEventListener('astro:after-swap', () => {
  const video = document.querySelector<HTMLVideoElement>('.hero-video');
  if (video) video.muted = video.defaultMuted;
});

document.addEventListener('astro:page-load', () => {
  const video = document.querySelector<HTMLVideoElement>('.hero-video');
  const mobileSource = video?.querySelector<HTMLSourceElement>('source[media]');
  if (!video || !mobileSource) return;

  const mobileViewport = window.matchMedia(mobileSource.media);
  const reload = () => video.load();
  mobileViewport.addEventListener('change', reload);

  document.addEventListener('astro:before-swap', () => {
    mobileViewport.removeEventListener('change', reload);
  }, { once: true });
});
