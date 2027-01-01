/* Starting the app */
$('appVersion').textContent = 'v' + APP_VERSION;
drawStrings();
drawA4();
route();
requestAnimationFrame(frame);
/* Let go of the microphone when the app is out of sight, and pick it up again on the way back */
let resumeMic = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    resumeMic = mic.state === 'on';
    stopBeat();
    // the browser's own "allow the microphone?" box can hide the page, so leave "asking" alone
    if (resumeMic) stopMic();
    stopNotes();
    forget();
  } else if (resumeMic) {
    resumeMic = false;
    startMic();
  }
});
/* ---------- installable app support ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
