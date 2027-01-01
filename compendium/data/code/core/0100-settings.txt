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
try {
  const s = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
  if (TUNINGS.some(t => t.id === s.tuning)) settings.tuning = s.tuning;
  if (Number.isInteger(s.a4) && s.a4 >= A4_MIN && s.a4 <= A4_MAX) settings.a4 = s.a4;
  settings.lefty = s.lefty === true;
} catch (e) {}
function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {}
}
const tuning = () => TUNINGS.find(t => t.id === settings.tuning);
