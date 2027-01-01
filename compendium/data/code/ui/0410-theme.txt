/* Auto, light and dark */
const THEMES = ['auto', 'light', 'dark'];
const BAR_COLOURS = { light: '#d6a062', dark: '#2a1710' }; // the same as --wood
let theme = 'auto';
try {
  const t = localStorage.getItem(THEME_KEY);
  if (THEMES.includes(t)) theme = t;
} catch (e) {}
function applyTheme() {
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', theme);
  $('themeBtn').textContent = theme === 'auto' ? 'Auto' : theme === 'light' ? 'Light' : 'Dark';
  // the phone's status bar: the page has a colour for each mode, so a fixed theme gives both the same
  for (const mode of ['light', 'dark'])
    document.querySelector(`meta[name="theme-color"][media*="${mode}"]`).content =
      BAR_COLOURS[theme === 'auto' ? mode : theme];
}
$('themeBtn').onclick = () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % 3];
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
  applyTheme();
};
applyTheme();
