/* Sound in: the microphone */
/* Nothing is recorded or sent anywhere: the app looks at a fraction of a second of sound at a time, then drops it. */
const mic = { state: 'off', stream: null, source: null, listener: null, wave: null, trouble: '' }; // off, asking, on
let awake = null;

const MIC_TROUBLE = {
  NotAllowedError: 'The microphone is blocked. Allow it in your browser’s settings, then tap here.',
  NotFoundError: 'No microphone was found. Connect one, then tap to try again.',
  NotReadableError: 'Another app is using the microphone. Close it, then tap to try again.',
};

async function startMic() {
  if (mic.state === 'on') wakeAudio();
  if (mic.state !== 'off') return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    mic.trouble = 'This browser can’t reach the microphone here. Open the app at its https web address.';
    return;
  }
  mic.state = 'asking';
  mic.trouble = '';
  stopNotes();
  audioRole('play-and-record');
  const ctx = wakeAudio();
  let stream;
  try {
    // the clean-up meant for voices would bend and fade a ringing string, so it's all turned off
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
  } catch (e) {
    mic.state = 'off';
    mic.trouble = MIC_TROUBLE[e.name] || 'The microphone didn’t start. Tap to try again.';
    audioRole('playback');
    return;
  }
  if (mic.state !== 'asking') return stream.getTracks().forEach(t => t.stop()); // the app was left meanwhile
  mic.stream = stream;
  mic.source = ctx.createMediaStreamSource(stream);
  const rumble = ctx.createBiquadFilter();
  rumble.type = 'highpass';
  rumble.frequency.value = 60;
  mic.listener = ctx.createAnalyser();
  mic.listener.fftSize = 8192;
  mic.wave = new Float32Array(8192);
  mic.source.connect(rumble).connect(mic.listener);
  // unplugged, or taken over by a phone call
  stream.getAudioTracks()[0].onended = () => {
    stopMic();
    mic.trouble = 'The microphone stopped. Tap to start it again.';
  };
  mic.state = 'on';
  holdScreen();
}
function stopMic() {
  if (mic.state === 'off' && !mic.trouble) return;
  if (mic.stream) mic.stream.getTracks().forEach(t => t.stop());
  if (mic.source) mic.source.disconnect();
  mic.stream = mic.source = mic.listener = null;
  mic.state = 'off';
  mic.trouble = '';
  audioRole('playback');
  letScreenSleep();
}
function hearWave() {
  mic.listener.getFloatTimeDomainData(mic.wave);
  return mic.wave;
}
/* the screen shouldn't go dark while both hands are on the ukulele */
const handsBusy = () => mic.state === 'on' || !!beat;
async function holdScreen() {
  if (awake) return;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (awake || !handsBusy()) return lock.release();
    awake = lock;
    lock.onrelease = () => {
      if (awake === lock) awake = null;
    };
  } catch (e) {}
}
function letScreenSleep() {
  if (awake && !handsBusy()) {
    awake.release().catch(() => {});
    awake = null;
  }
}
