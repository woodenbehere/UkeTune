/* Settings, remembered on this phone */
const APP_VERSION = '@@VERSION@@';
const $ = id => document.getElementById(id);
/* All the Parden Web Apps share one address, so every key starts with this app's name */
const SETTINGS_KEY = 'uketune_v1',
  THEME_KEY = 'uketune_theme';
const A4_MIN = 415,
  A4_MAX = 466;
/** @type {Settings} */
const settings = { tuning: 'high-g', a4: 440, lefty: false };
const STANDARD = { ...settings };
/* Take on saved settings (from this phone or a backup) wherever this phone still has the standard one, and only ones
   that make sense */
function addSettings(s) {
  if (!s || typeof s !== 'object') return;
  const good = {
    tuning: TUNINGS.some(t => t.id === s.tuning),
    a4: Number.isInteger(s.a4) && s.a4 >= A4_MIN && s.a4 <= A4_MAX,
    lefty: typeof s.lefty === 'boolean',
  };
  for (const k of Object.keys(good)) if (good[k] && settings[k] === STANDARD[k]) settings[k] = s[k];
}
try {
  addSettings(JSON.parse(localStorage.getItem(SETTINGS_KEY)));
} catch (e) {}
function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {}
}
const tuning = () => TUNINGS.find(t => t.id === settings.tuning);
