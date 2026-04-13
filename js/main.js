const homeSubtitleElement = document.getElementById('home-subtitle');
const homeSubtitleText = "Software Developer";

const speeds = {
  type: 200,
  erase: 100,
  pause: 5000,
  restart: 2000,
};

const wait = (ms) => new Promise(res => setTimeout(res, ms));

async function startTypingEffect() {
  while (true) {
    // Typing Phase
    for (let i = 0; i <= homeSubtitleText.length; i++) {
      homeSubtitleElement.textContent = homeSubtitleText.slice(0, i);
      await wait(speeds.type);
    }

    // Wait at the end
    await wait(speeds.pause);

    // Erasing Phase
    for (let i = homeSubtitleText.length; i >= 0; i--) {
      homeSubtitleElement.textContent = homeSubtitleText.slice(0, i);
      await wait(speeds.erase);
    }

    // Brief pause before restarting
    await wait(speeds.restart);
  }
}

startTypingEffect();

async function copyEmail(event) {
  event.stopPropagation();
  event.preventDefault();

  try {
    await navigator.clipboard.writeText("tmutshaeni4@gmail.com");
    alert("Email was copied to your clipboard.");
  } catch (err) {
    console.error("Failed to copy: ", err);
  }
}
