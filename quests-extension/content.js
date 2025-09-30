let currentAudio = null;

const banners = {
  ticketReview: "banners/ticket-review.webp",
  ticketReviewLeft: "banners/ticket-review-left.webp",
};

const sounds = {
  ticketInProgress: "sounds/ticket-in-progress.mp3",
  ticketLeft: "sounds/enemy-failed.mp3",
};

const bannerSounds = {
  ticketReview: "ticketInProgress",
  ticketReviewLeft: "ticketLeft",
};

const delays = {
  prMerged: 3000,
  repoCreated: 3000,
  prMade: 0,
  repoDeleted: 0,
};

const animations = {
  duration: 1000,
  span: 3500,
  easings: {
    easeOutQuart: "cubic-bezier(0.25, 1, 0.5, 1)",
  },
};

chrome.runtime.onMessage.addListener((message) => {
  if (!message?.action) return;
  show(message.action);
});

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio.src = "";
    currentAudio = null;
  }
}

function show(action, delay = 1000 + (delays[action] || 0)) {
  if (action in banners === false) return;

  stopAudio();

  const banner = document.createElement("img");
  banner.src = chrome.runtime.getURL(banners[action]);
  banner.style.position = "fixed";
  banner.style.top = "0px";
  banner.style.left = "50%";
  banner.style.transform = "translateX(-50%)";
  banner.style.zIndex = "9999";
  banner.style.width = "50%";
  banner.style.height = "100vh";
  banner.style.objectFit = "cover";
  banner.style.objectPosition = "center";
  banner.style.opacity = "1";
  banner.style.pointerEvents = "none";

  const audio = new Audio(chrome.runtime.getURL(sounds[bannerSounds[action]]));
  audio.volume = 0.25;
  currentAudio = audio;

  setTimeout(() => {
    requestIdleCallback(() => {
      document.body.appendChild(banner);

      banner.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: animations.duration,
        easing: animations.easings.easeOutQuart,
        fill: "forwards",
      });

      audio.play().catch(() => {});
    });
  }, delay);

  setTimeout(() => {
    banner.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: animations.duration,
      easing: animations.easings.easeOutQuart,
      fill: "forwards",
    });

    setTimeout(() => {
      banner.remove();
    }, animations.duration + delay);
  }, animations.span + delay);

  audio.remove();
}

window.addEventListener("beforeunload", stopAudio);
