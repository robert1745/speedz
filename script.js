const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');

speedSlider.addEventListener('input', async function () {
  const speed = parseFloat(this.value);
  speedValue.textContent = speed.toFixed(2) + 'x';

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: "setSpeed", speed: speed });
});
