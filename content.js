chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "setSpeed") {
    const trySetSpeed = () => {
      const video = document.querySelector('video');
      if (video) {
        video.playbackRate = message.speed;
      } else {
        setTimeout(trySetSpeed, 500);
      }
    };
    trySetSpeed();
  }
});
