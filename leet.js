let cursor = 0;
const LEET_CODE = [49, 51, 51, 55];
document.addEventListener('keydown', (f) => {
  cursor = (f.keyCode == LEET_CODE[cursor]) ? cursor + 1 : 0;
  if (cursor == LEET_CODE.length) window.location.replace("leet.html");
});