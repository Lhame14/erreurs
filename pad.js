let pad = 0;
const PAD_CODE = [97, 99, 99, 103];
document.addEventListener('keydown', (e) => {
  pad = (e.keyCode == PAD_CODE[pad]) ? pad + 1 : 0;
  if (pad == PAD_CODE.length) window.location.replace("leet.html");
});