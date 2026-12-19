(function(){

// Generated from version.json by tools/release.cjs.
const APP_VERSION = "7.13.10";
document.documentElement.dataset.appVersion = APP_VERSION;
const appVersionLabel = document.getElementById("appVersion");
if (appVersionLabel) appVersionLabel.textContent = `v${APP_VERSION}`;

// =======================
// DOM LAYER
// =======================
const DOM = {
  audio: document.getElementById("audio"),
  list: document.getElementById("list"),
  playBtn: document.getElementById("play"),
  muteBtn: document.getElementById("mute"),
  volume: document.getElementById("volume"),
  menuBtn: document.getElementById("menu-btn"),
  menuPopup: document.getElementById("menu"),
  menuDownload: document.getElementById("menu-download"),
  menuShare: document.getElementById("menu-share"),
  bar: document.getElementById("bar"),
  search: document.getElementById("search"),
  clearBtn: document.getElementById("clear-search"),
  tabFavorites: document.getElementById("tab-favorites"),
  repeatBtn: document.getElementById("repeat"),
  shuffleBtn: document.getElementById("shuffle"),
  player: document.querySelector(".player"),
  collapseBtn: document.getElementById("collapse-btn"),
  cover: document.getElementById("cover"),
  title: document.getElementById("title"),
  time: document.getElementById("time"),
  progress: document.getElementById("progress"),

  sideMenu: document.getElementById("side-menu"),
  overlay: document.getElementById("menu-overlay"),
  menuToggle: document.getElementById("menu-toggle")
};


// =======================
// THEME (auto / light / dark)
// =======================
const THEME_KEY = "alatipha_theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(mode) {
  const isDark =
    mode === "dark" ||
    (mode === "auto" && systemDark.matches);

  document.body.classList.toggle("theme-dark", isDark);
  document.documentElement.classList.remove("theme-dark-pending");

  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === mode);
  });
}

function setTheme(mode) {
  localStorage.setItem(THEME_KEY, mode);
  applyTheme(mode);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "auto";
  applyTheme(saved);

  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.addEventListener("click", () => setTheme(btn.dataset.theme));
  });

  // Live-update when in auto mode and system theme changes
  systemDark.addEventListener("change", () => {
    const current = localStorage.getItem(THEME_KEY) || "auto";
    if (current === "auto") applyTheme("auto");
  });
}

initTheme();


/* =========================
   SUPPORTER KEY SYSTEM
   ─────────────────────────
   Keys follow format: ALATIPHYMUSIC-XXXX-YYYY
   where YYYY is a checksum derived from XXXX.
   Uses its own prefix, checksum salt, and
   localStorage key so a key (or activation)
   in GES Pasco/PromoHub does NOT unlock this
   app, and vice versa — same origin, but kept
   fully independent.
   This is a soft gate, not real security —
   anyone viewing source can find the algorithm.
   It's meant to reward genuine supporters, not
   stop determined bypassing.
========================= */

const SUPPORTER_STORAGE_KEY = "alatiphyMusic_isSupporter";

function supporterChecksum(code) {
  let sum = 0;
  for (let i = 0; i < code.length; i++) {
    // different multiplier/offset than GES Pasco
    // so checksums (and therefore valid keys) differ
    sum += code.charCodeAt(i) * (i + 13) + 5;
  }
  return (sum % 9973).toString(36).toUpperCase().padStart(4, "0");
}

function isValidSupporterKey(key) {
  const clean = key.trim().toUpperCase();
  const match = clean.match(/^ALATIPHYMUSIC-([A-Z0-9]{4,8})-([A-Z0-9]{4})$/);
  if (!match) return false;
  const [, code, checksum] = match;
  return supporterChecksum(code) === checksum;
}

function isSupporter() {
  return localStorage.getItem(SUPPORTER_STORAGE_KEY) === "true";
}

function applySupporterUI() {
  const momoSection = document.getElementById("momoSection");
  const thanks = document.getElementById("supporterThanks");
  if (!momoSection || !thanks) return;

  if (isSupporter()) {
    momoSection.style.display = "none";
    thanks.style.display = "flex";
  } else {
    momoSection.style.display = "block";
    thanks.style.display = "none";
  }
}

const supporterKeyModal = document.getElementById("supporterKeyModal");
const supporterKeyLink = document.getElementById("supporterKeyLink");
const supporterKeyClose = document.getElementById("supporterKeyClose");
const supporterKeyInput = document.getElementById("supporterKeyInput");
const supporterKeySubmit = document.getElementById("supporterKeySubmit");
const supporterKeyError = document.getElementById("supporterKeyError");

if (supporterKeyLink) {
  supporterKeyLink.addEventListener("click", () => {
    supporterKeyModal.classList.add("open");
    supporterKeyError.textContent = "";
    supporterKeyInput.value = "";
    supporterKeyInput.focus();
  });
}

if (supporterKeyClose) {
  supporterKeyClose.addEventListener("click", () => {
    supporterKeyModal.classList.remove("open");
  });
}

if (supporterKeySubmit) {
  supporterKeySubmit.addEventListener("click", () => {
    const key = supporterKeyInput.value;
    if (isValidSupporterKey(key)) {
      localStorage.setItem(SUPPORTER_STORAGE_KEY, "true");
      supporterKeyModal.classList.remove("open");
      applySupporterUI();
    } else {
      supporterKeyError.textContent = "Invalid key. Please check and try again.";
    }
  });
}

/* Apply supporter UI on load */
applySupporterUI();


// =======================
// DATA (SONGS)
// =======================

const COVER = "assets/default-cover.png";
const IMAGE_FALLBACK = "icon-192.png";

// An unavailable song image always falls back to packaged artwork.
document.addEventListener("error", event => {
  const image = event.target;
  if (image?.tagName !== "IMG") return;
  const fallback = new URL(IMAGE_FALLBACK, document.baseURI).href;
  if (image.src !== fallback) image.src = fallback;
}, true);


const songs = [
{ 
   title:"Awake Ghana Youth - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Awake%2C%20Ghana%20Youth%20%28R%26B%29%20-%20AlatiphA%20AI.mp3", 
   tags: ["rnb"]
},

{ 
   title: "Bare Teeth of Hypocrisy (Rap) - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Bare%20Teeth%20of%20Hypocrisy%20-%20AlatiphA%20AI%28MP3_160K%29_1.mp3", 
   tags: ["rap"]
}, 

{ 
   title: "Chalk Dust Promises (Remix) - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Chalk%20Dust%20Promises%20%28Remix%29%20-%20AlatiphA%20AI%28MP3_160K%29.mp3",
    tags: ["rap", "remix"]
},

{ 
   title: "Geography of Greed - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Geography%20of%20greed%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
}, 
        
{ 
   title: "LGBTQ not a Priority - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/LGBTQ%20%20Not%20a%20Priority%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Neutral no More - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Neutral%20No%20More%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Preach Reset - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Preach%20Reset%20%28R%26B%29%20-%20AlatiphA%20AI.mp3", 
   tags: ["rnb"]
},  

{
   title: "Scorecard Flow - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Scorecard%20Flow%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{
   title: "Stand or Fall - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Stand%20or%20fall%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{
   title: "Agyapadie Promax (State Capture) (R&B) - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/Agyapadie%20Promax%20%28State%20Capture%29%20%28R_B%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rnb"]
},

{
   title: "Still Standing - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Still%20Standing%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{
   title: "Too Big for Their Games - AlatiphA",
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Too%20Big%20for%20Their%20Games%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Weatherproof Lies (Rap) - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Weatherproof%20Lies%20%28Rap%29%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Wo de ya ka - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Wo%20de%20ya%20ka%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap", "afrobeats"]
},

{ title: "Yawa Season (Remix) - AlatiphA", 
  src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/Yawa%20Season%20%28Remix%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "remix"]
},

{ 
   title: "ORAL vs OCAL (Remix) - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/ORAL%20vs%20OCAL%20%28Remix%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "remix"]
},

{ 
   title: "Weatherproof Lies (R&B) - AlatiphA",  
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Weatherproof%20Lies%20%28R%26B%29%20-%20AlatiphA%20AI.mp3", 
   tags: ["rnb"]
},

{ 
   title: "Chalk Dust Promises - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Chalk%20Dust%20Promises%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{
   title: 'Rap Lyric Tribute: "Shield and Pillar" - AlatiphA', 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Rap%20Lyric%20Tribute%20%E2%80%93%20_Shield%20and%20Pillar_%28From%20Black%20Maria%20to%20their%20Commander%29%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Preach Reset (Rap) - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Preach%20Reset%20%28Rap%29%20-%20AlatiphA%20AI.mp3", 
   tags: ["rap"]
},

{ 
   title: "No Be Pawn (Remix) - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/No%20Be%20Pawn%20%28Remix%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "remix"]
},

{
   title: "Agyapadie Promax (State Capture) (Rap) - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/Agyapadie%20Promax%20%28State%20Capture%29%20%28Rap%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Awake, Ghana Youth (Rap) - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/Awake_%20Ghana%20Youth%20%28Rap%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{
   title: "Shee mungani - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Shee%20mungani%20-%20AlatiphA%20AI%28MP3_160K%29.mp3", 
   tags: ["rap", "afrobeats"]
},

{ 
   title: "ORAL vs OCAL (Afrobeat) - AlatiphA",     
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/ORAL%20vs%20OCAL%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "afrobeats"]
},

{ 
   title: "Preach Reset (Rap) - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/Preach%20Reset%20%28Rap%29%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{
   title: "Yawa Season - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/Yawa%20Season%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap"]
}, 

{
   title: "No Be Pawn - AlatiphA", 
   src: "https://archive.org/download/no-be-pawn-remix-alatiph-a-mp-3-160-k/No%20Be%20Pawn%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap"]
}, 

{ 
   title: "Wins Only (Reset On Course) (Rap) - AlatiphA", 
   src: "https://archive.org/download/wins-only-reset-on-course-rap-alatiph-a/Wins%20Only%20%28Reset%20On%20Course%29%20%28Rap%29%20-%20AlatiphA.mp3", 
   tags: ["rap"]
},

{ 
   title: "Galamsey Tears & Church Power (Rap) - AlatiphA", 
   src: "https://archive.org/download/wins-only-reset-on-course-rap-alatiph-a/Galamsey%20Tears%20%26%20Church%20Power%20%28Rap%29%20-%20AlatiphA.mp3", 
   tags: ["rap"]
},

{ 
   title: "Aku Deception (Rap) - AlatiphA", 
   src: "https://archive.org/download/wins-only-reset-on-course-rap-alatiph-a/Aku%20Deception%20%28Rap%29%20-%20AlatiphA.mp3", 
   tags: ["rap"]
}, 

{ 
   title: "1 Job_ 3 Shifts... Now Hustle - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/1%20Job_%203%20Shifts...%20Now%20Hustle%28MP3_160K%29.mp3", 
   tags: ["rap"]
},

{ 
   title: "Weatherproof Lies (Remix) - AlatiphA", 
   src: "https://archive.org/download/too-big-for-their-games-alatiph-a-ai-mp-3-160-k/Weatherproof%20Lies%20%28Remix%29%20-%20AlatiphA%20AI.mp3", 
   tags: ["remix"]
},

{ 
   title: "Today is yours, Mama (Afrobeat) - AlatiphA", 
   src: "https://archive.org/download/today-is-yours-mama-remix-alatiph-a/Today%20is%20yours%2C%20Mama%20%28Afrobeat%29%20-%20AlatiphA.mp3", 
   tags: ["rap", "afrobeats"]
},

{ 
   title: "Today is yours, Mama (R&B) - AlatiphA", 
   src: "https://archive.org/download/today-is-yours-mama-remix-alatiph-a/Today%20is%20yours%2C%20Mama%20%28R%26B%29%20-%20AlatiphA.mp3", 
   tags: ["rnb", "recentlyadded"]
},

{ 
   title: "Today is yours, Mama (Remix) - AlatiphA", 
   src: "https://archive.org/download/today-is-yours-mama-remix-alatiph-a/Today%20is%20yours%2C%20Mama%20%28Remix%29%20-%20AlatiphA.mp3", 
   tags: ["remix", "recentlyadded"]
},

{ 
   title: "Beyond the headlines (Nyaba Diaries) - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a/Beyond%20the%20headlines%20%28Nyaba%20Diaries%29%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Defending Chains - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a/Defending%20Chains%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "No Fear Law - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a/No%20Fear%20Law%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Built on Pillars - AlatiphA", 
   src: "https://archive.org/download/built-on-pillars-alatiph-a/Built%20on%20Pillars%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Built on Pillars (Remix) - AlatiphA", 
   src: "https://archive.org/download/built-on-pillars-alatiph-a/Built%20on%20Pillars%20%28Remix%29%20-%20AlatiphA.mp3", 
   tags: ["remix", "recentlyadded"]
}, 

{ 
   title: "Republic of Dumsor - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a_202606/Republic%20of%20Dumsor%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Watered Down - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a_202606/Watered%20Down%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Scam season - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a_202606/Scam%20season%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Unholy Alliance - AlatiphA", 
   src: "https://archive.org/download/beyond-the-headlines-nyaba-diaries-alatiph-a_202606/Unholy%20Alliance%20-%20AlatiphA.mp3", 
   tags: ["rap", "recentlyadded"]
}, 

{ 
   title: "Stupid - AlatiphA", 
   src: "https://archive.org/download/tears-in-the-rain-alatiph-a-mp-3-160-k/Stupid%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Tears in the Rain - AlatiphA", 
   src: "https://archive.org/download/tears-in-the-rain-alatiph-a-mp-3-160-k/Tears%20in%20the%20Rain%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rnb", "recentlyadded"]
},  

{
   title: "The Elite - AlatiphA", 
   src: "https://archive.org/download/the-elite-alatiph-a-mp-3-160-k/The%20Elite%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "recentlyadded"]
}, 

{ 
   title: "Silent Titles - AlatiphA", 
   src: "https://archive.org/download/double-standards-alatiph-a-mp-3-160-k/Silent%20Titles%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "recentlyadded"]
},

{ 
   title: "Echo Chamber - AlatiphA", 
   src: "https://archive.org/download/double-standards-alatiph-a-mp-3-160-k/Echo%20Chamber%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "recentlyadded"]
},  

{
   title: "Double Standards - AlatiphA", 
   src: "https://archive.org/download/double-standards-alatiph-a-mp-3-160-k/Double%20Standards%20-%20AlatiphA%28MP3_160K%29.mp3", 
   tags: ["rap", "recentlyadded"]
}


];



// =======================
// STATE LAYER
// =======================
const STATE = {
  songs: songs,
  
  db: null,
  downloadedSongs: {}, 

  currentIndex: (() => {
  const i = parseInt(localStorage.getItem("index"));
  return Number.isInteger(i) && i >= 0 && i < songs.length ? i : 0;
})(),

  favorites: JSON.parse(localStorage.getItem("favorites")) || [],
  activePlaylist: "all",
  showFavoritesOnly: false,
  shuffle: false,
  repeat: localStorage.getItem("repeat") || "off",
  isMuted: JSON.parse(localStorage.getItem("muted")) || false,
lastVolume: parseFloat(localStorage.getItem("volume")) || 1,
  isMini: false,
  isSeeking: false,
  view: "home", 
  touchStartTime: 0,
  isSwipeAllowed: false,
  durations: {}, 
  renderTimer: null, 
  playbackQueue: null,
  nextBufferAudio: new Audio()
};


// One atomic record keeps the position tied to the song, even if the list changes.
const PLAYBACK_KEY = "alatiphy_playback_v1";
let restoredPlayback = null;
try {
  const saved = JSON.parse(localStorage.getItem(PLAYBACK_KEY));
  const index = saved && STATE.songs.findIndex(song => song.src === saved.src);
  if (saved && index >= 0 && Number.isFinite(saved.time) && saved.time >= 0) {
    STATE.currentIndex = index;
    restoredPlayback = saved;
    if (Array.isArray(saved.queue)) {
      STATE.playbackQueue = saved.queue.map(src => STATE.songs.findIndex(song => song.src === src)).filter(i => i >= 0);
    }
  }
} catch (err) {
  console.warn("Could not restore playback", err);
}
let loadedSongSrc = null;
let lastPlaybackSave = 0;
let clearingData = false;
let updatePlayback = null;
window.addEventListener("alatiphy:before-update", () => {
  savePlaybackPosition();
  updatePlayback = { time: DOM.audio.currentTime, playing: !DOM.audio.paused };
  // Release the live audio request so the new worker can activate.
  DOM.audio.pause();
  DOM.audio.removeAttribute("src");
  DOM.audio.load();
});
window.addEventListener("alatiphy:update-failed", async () => {
  const resume = updatePlayback;
  updatePlayback = null;
  if (!resume) return;
  await loadSong(resume.time);
  if (resume.playing) playSong();
});

// Add only one Back step per page session. A second Back can leave normally.
let backStepUsed = false;
function protectPlaybackNavigation() {
  if (backStepUsed || history.state?.alatiphyPlayer) return;
  history.pushState({ ...history.state, alatiphyPlayer: true }, "");
}
window.addEventListener("popstate", () => {
  if (STATE.view === "faq") {
    switchView(faqPreviousView);
    return;
  }
  if (history.state?.alatiphyFaq) {
    renderFaq();
    return;
  }
  if (history.state?.alatiphyPlayer || backStepUsed) return;
  backStepUsed = true;
  DOM.sideMenu.classList.remove("open");
  DOM.overlay.classList.remove("show");
  supporterKeyModal?.classList.remove("open");
  DOM.menuPopup.style.display = "none";
  switchView("home");
  STATE.isMini = true;
  DOM.player.classList.add("mini");
  document.querySelector(".app").classList.add("mini-player");
  updateCollapseIcon();
  setTimeout(updateMarquee, 80);
  savePlaybackPosition();
});

function savePlaybackPosition() {
  if (clearingData || updatePlayback || !loadedSongSrc || DOM.audio.readyState < 1) return;
  const time = DOM.audio.currentTime;
  if (!Number.isFinite(time)) return;
  try {
    localStorage.setItem(PLAYBACK_KEY, JSON.stringify({
      src: loadedSongSrc,
      time,
      playing: !DOM.audio.paused && !DOM.audio.ended,
      queue: STATE.playbackQueue?.map(index => STATE.songs[index]?.src).filter(Boolean)
    }));
  } catch (err) {
    console.warn("Could not save playback", err);
  }
}
DOM.audio.addEventListener("timeupdate", () => {
  if (Date.now() - lastPlaybackSave >= 1000) {
    savePlaybackPosition();
    lastPlaybackSave = Date.now();
  }
});
DOM.audio.addEventListener("seeked", savePlaybackPosition);
DOM.audio.addEventListener("pause", savePlaybackPosition);
DOM.audio.addEventListener("play", () => {
  protectPlaybackNavigation();
  savePlaybackPosition();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    savePlaybackPosition();
    // Release the secondary preload request before Android backgrounds the PWA.
    // The active DOM.audio element is deliberately left untouched.
    releasePreloadBuffer();
    recordPlaybackDiagnostic("page-hidden");
  } else {
    recordPlaybackDiagnostic("page-visible");
    // If Android paused the media while the PWA was backgrounded, retry
    // only when playback was still wanted by the user.
    recoverUnexpectedPause("visibility-visible");
    // Re-prepare the next track only after the PWA is active again.
    if (wantsPlayback && !DOM.audio.paused && !DOM.audio.ended) preloadNextTrack();
  }
});
window.addEventListener("pagehide", savePlaybackPosition);


/* ====== DURATION_KEY - Change if songs change ====== */

const DURATION_KEY = "alatiphy_beta_durations_v2";

try {
  const cached = JSON.parse(localStorage.getItem(DURATION_KEY));

  if (cached && typeof cached === "object") {
    STATE.durations = cached.durations || {};
    STATE.durationHash = cached.hash || "";
  }

} catch (e) {
  STATE.durations = {};
  STATE.durationHash = "";
}

function generateSongHash() {
  return STATE.songs.map(s => s.src).join("|");
}

console.log("Songs loaded:", STATE.songs.length);

//DURATION LOADER 
function loadDurations() {

  const currentHash = generateSongHash();

  // ✅ If songs unchanged and durations exist → STOP
  if (
    STATE.durationHash === currentHash &&
    Object.keys(STATE.durations).length === STATE.songs.length
  ) {
    console.log("Durations already cached. Skipping scan.");
    return;
  }

  console.log("Scanning durations...");

  STATE.durationHash = currentHash;

  let index = 0;

  function scanNext() {

    if (index >= STATE.songs.length) {
      console.log("Duration scan complete.");
      saveDurations();
      return;
    }

    // skip already cached
    if (STATE.durations[index]) {
      index++;
      scanNext();
      return;
    }

    const audio = new Audio();
    audio.src = STATE.songs[index].src;
    audio.preload = "metadata";

    audio.addEventListener("loadedmetadata", () => {

      const duration = audio.duration;

      if (duration && isFinite(duration)) {
        STATE.durations[index] = duration;

        // Save progressively (safe)
        saveDurations();

        // Update only that item visually
        updateSingleDuration(index, duration);
      }

      index++;

      // throttle to avoid UI lag
      setTimeout(scanNext, 150);
    });

    audio.addEventListener("error", () => {
      index++;
      setTimeout(scanNext, 150);
    });
  }

  scanNext();
}

/* ===== UPDATE DURATION ===== */
function updateSingleDuration(index, duration) {

  const el = DOM.list.querySelector(
    `.song[data-index="${index}"] .duration`
  );

  if (el) {
    el.textContent = formatTime(duration);
  }
}

/* ===== SAVE DURATIONS ===== */
function saveDurations() {
  try {
    localStorage.setItem(
      DURATION_KEY,
      JSON.stringify({
        durations: STATE.durations,
        hash: STATE.durationHash
      })
    );
  } catch (e) {
    console.log("Duration save failed", e);
  }
}


// =======================
// INDEXED DB
// =======================

const DB = {
  name: "AlatiphAMusicDB",
  version: 1,
  database: null
};

// OPEN DATABASE
function openDatabase() {

  return new Promise((resolve, reject) => {

    const request = indexedDB.open(
      DB.name,
      DB.version
    );

    // CREATE TABLES
    request.onupgradeneeded = function (event) {

      const db = event.target.result;

      // SONG STORAGE
      if (!db.objectStoreNames.contains("songs")) {

        const store = db.createObjectStore(
          "songs",
          { keyPath: "id" }
        );

        store.createIndex(
          "title",
          "title",
          { unique: false }
        );
      }
    };

    // SUCCESS
    request.onsuccess = function (event) {

      DB.database = event.target.result;

      console.log("IndexedDB ready");

      resolve(DB.database);
    };

    // ERROR
    request.onerror = function (event) {

      console.error(
        "IndexedDB failed",
        event.target.error
      );

      reject(event.target.error);
    };
  });
}

/* ===== SAVE SONG ===== */
function saveSongToDB(songData) {

  return new Promise((resolve, reject) => {

    try {

      const transaction = DB.database.transaction(
        ["songs"],
        "readwrite"
      );

      const store = transaction.objectStore("songs");

      const request = store.put(songData);

      transaction.oncomplete = () => resolve(true);
      transaction.onabort = () => reject(transaction.error || new Error("Audio save was interrupted"));
      transaction.onerror = () => reject(transaction.error || new Error("Audio save failed"));

      request.onerror = (event) => {

        console.error(
          "Failed to save song",
          event.target.error
        );

        reject(event.target.error);
      };

    } catch (err) {

      console.error(err);

      reject(err);
    }
  });
}

/* ===== GET SONGS ===== */
function getSongFromDB(id) {

  return new Promise((resolve, reject) => {

    try {

      const transaction = DB.database.transaction(
        ["songs"],
        "readonly"
      );

      const store = transaction.objectStore("songs");

      const request = store.get(id);

      request.onsuccess = () => {
        resolve(request.result || null);
      };

      request.onerror = (event) => {

        console.error(
          "Failed to get song",
          event.target.error
        );

        reject(event.target.error);
      };

    } catch (err) {

      console.error(err);

      reject(err);
    }
  });
}

// GET ALL DOWNLOADED SONGS
function getAllDownloadedSongs() {

  return new Promise((resolve, reject) => {

    try {

      const transaction = DB.database.transaction(
        ["songs"],
        "readonly"
      );

      const store = transaction.objectStore("songs");

      const request = store.getAll();

      request.onsuccess = () => {
        resolve(request.result || []);
      };

      request.onerror = (event) => {

        console.error(
          "Failed to load downloads",
          event.target.error
        );

        reject(event.target.error);
      };

    } catch (err) {

      console.error(err);

      reject(err);
    }
  });
}


// =======================
// LOGIC
// =======================

/* ===== SCHEDULE RENDER ===== */
function scheduleRender() {

  if (STATE.renderTimer) return;

  STATE.renderTimer = requestAnimationFrame(() => {
    renderList(DOM.search.value);
    STATE.renderTimer = null;
  });
}

/* ===== PLAYBACK SOURCES ===== */
let activeBlobURL = null;
let preparedTrack = null;
let loadSequence = 0;
let cancelPendingLoad = null;
let currentUsesLocal = false;
let wantsPlayback = false;

function playbackStatus(message) {
  const status = document.getElementById("playback-status");
  if (status) status.textContent = message;
}

const PLAYBACK_DIAGNOSTICS_KEY = "alatiphy_playback_diagnostics_v1";
function recordPlaybackDiagnostic(type, details = {}) {
  try {
    let entries = [];
    try {
      const saved = JSON.parse(localStorage.getItem(PLAYBACK_DIAGNOSTICS_KEY) || "[]");
      if (Array.isArray(saved)) entries = saved;
    } catch (_) {}
    const audio = DOM.audio;
    entries.push({
      type, at: new Date().toISOString(), version: APP_VERSION,
      track: STATE.songs[STATE.currentIndex]?.title || "Unknown",
      src: loadedSongSrc || "",
      time: Number.isFinite(audio.currentTime) ? Number(audio.currentTime.toFixed(2)) : null,
      duration: Number.isFinite(audio.duration) ? Number(audio.duration.toFixed(2)) : null,
      paused: !!audio.paused, ended: !!audio.ended,
      readyState: audio.readyState, networkState: audio.networkState,
      visibility: document.visibilityState || "unknown",
      online: navigator.onLine !== false, wantsPlayback,
      mediaSessionState: navigator.mediaSession?.playbackState || "none",
      ...details
    });
    localStorage.setItem(PLAYBACK_DIAGNOSTICS_KEY, JSON.stringify(entries.slice(-120)));
  } catch (err) { console.debug("Playback diagnostic could not be saved", err); }
}
function buildPlaybackDiagnosticsReport() {
  let events = [];
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYBACK_DIAGNOSTICS_KEY) || "[]");
    if (Array.isArray(saved)) events = saved;
  } catch (err) {
    return JSON.stringify({ error: "Could not read playback diagnostics", message: String(err) }, null, 2);
  }
  return JSON.stringify({
    app: "Alatiphy", version: APP_VERSION, exportedAt: new Date().toISOString(),
    userAgent: navigator.userAgent,
    standalone: window.matchMedia?.("(display-mode: standalone)")?.matches || navigator.standalone === true,
    eventCount: events.length,
    events
  }, null, 2);
}

function showPlaybackDiagnostics(report, message) {
  const output = document.getElementById("playbackDiagnosticsOutput");
  const status = document.getElementById("playbackDiagnosticsStatus");
  if (!output || !status) {
    alert("The diagnostics display is unavailable. Please reopen About and try again.");
    return;
  }
  output.value = report;
  output.hidden = false;
  status.textContent = message;
  output.focus();
  output.select();
  output.setSelectionRange(0, output.value.length);
}

async function copyPlaybackDiagnostics() {
  const report = buildPlaybackDiagnosticsReport();
  showPlaybackDiagnostics(report, "Diagnostics are displayed below. If automatic copying does not work, long-press the text, choose Select all, then Copy.");
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(report);
      const status = document.getElementById("playbackDiagnosticsStatus");
      if (status) status.textContent = "Diagnostics copied. You can paste the text here.";
    }
  } catch (err) {
    // Keep the report visible so Android users can copy it manually.
  }
}

function downloadPlaybackDiagnostics() {
  const report = buildPlaybackDiagnosticsReport();
  showPlaybackDiagnostics(report, "The file download is not supported reliably in this installed app. The diagnostics text is shown below. Long-press, Select all, then Copy, and paste it into this chat.");
}

document.addEventListener("freeze", () => recordPlaybackDiagnostic("page-freeze", {
  audioPausedAtFreeze: DOM.audio.paused,
  wantsPlaybackAtFreeze: wantsPlayback,
  mediaSessionAtFreeze: navigator.mediaSession?.playbackState || "none"
}));
document.addEventListener("resume", () => {
  recordPlaybackDiagnostic("page-resume");
  if (document.visibilityState === "visible") recoverUnexpectedPause("resume");
});
window.addEventListener("pageshow", event => {
  recordPlaybackDiagnostic("page-show", { persisted: !!event.persisted });
  if (document.visibilityState === "visible") recoverUnexpectedPause("pageshow");
});
function hasSavedAudio(entry) {
  return !!(entry && entry.blob instanceof Blob && entry.blob.size > 0);
}
function capturePlaybackQueue() {
  STATE.playbackQueue = getCurrentPlaylist().map(item => item.index);
}
function getPlaybackPlaylist() {
  const queue = STATE.playbackQueue
    ? STATE.playbackQueue.map(index => ({ song: STATE.songs[index], index })).filter(item => item.song)
    : getCurrentPlaylist();
  return navigator.onLine === false ? queue.filter(item => isOfflineAvailable(item.index)) : queue;
}
function releasePreloadBuffer() {
  STATE.nextBufferAudio.removeAttribute("src");
  STATE.nextBufferAudio.load();
  if (preparedTrack?.blobURL) {
    URL.revokeObjectURL(preparedTrack.blobURL);
    preparedTrack.blobURL = null;
  }
}
function clearPreload() {
  STATE.nextBufferAudio.removeAttribute("src");
  STATE.nextBufferAudio.load();
  if (preparedTrack?.blobURL) URL.revokeObjectURL(preparedTrack.blobURL);
  preparedTrack = null;
}

/* ===== LOAD SONG ===== */
async function loadSong(resumeTime = 0) {
  const song = STATE.songs[STATE.currentIndex];
  if (!song) return false;
  savePlaybackPosition();
  const sequence = ++loadSequence;
  if (cancelPendingLoad) cancelPendingLoad();
  loadedSongSrc = null;
  const previousBlobURL = activeBlobURL;
  activeBlobURL = null;
  const local = STATE.downloadedSongs[song.src];
  currentUsesLocal = hasSavedAudio(local);
  if (navigator.onLine === false && !currentUsesLocal) {
    DOM.audio.pause();
    DOM.audio.removeAttribute("src");
    DOM.audio.load();
    if (previousBlobURL) URL.revokeObjectURL(previousBlobURL);
    clearPreload();
    playbackStatus("This song is not saved on this device. Choose a song from Downloads.");
    syncPlaybackUI();
    return false;
  }
  let src = song.src;
  if (currentUsesLocal) {
    if (preparedTrack?.src === song.src && preparedTrack.blobURL) {
      activeBlobURL = preparedTrack.blobURL;
      preparedTrack.blobURL = null; // Ownership moves to the main audio element.
    } else activeBlobURL = URL.createObjectURL(local.blob);
    src = activeBlobURL;
  }
  clearPreload();
  loadedSongSrc = song.src;
  DOM.cover.src = song.cover || COVER;
  const titleSpan = document.createElement("span");
  titleSpan.textContent = song.title;
  titleSpan.dataset.title = song.title;
  DOM.title.replaceChildren(titleSpan);
  DOM.cover.classList.add("loading");
  playbackStatus(currentUsesLocal ? "Saved on this device" : "Loading stream…");
  updateMediaSession();
  updateMarquee();
  const ready = await new Promise(resolve => {
    function finish(ok) {
      DOM.audio.removeEventListener("loadedmetadata", onReady);
      DOM.audio.removeEventListener("error", onError);
      if (cancelPendingLoad === cancel) cancelPendingLoad = null;
      resolve(ok);
    }
    const onReady = () => finish(true);
    const onError = () => finish(false);
    const cancel = () => finish(false);
    cancelPendingLoad = cancel;
    DOM.audio.addEventListener("loadedmetadata", onReady);
    DOM.audio.addEventListener("error", onError);
    DOM.audio.preload = "auto";
    DOM.audio.src = src;
    if (previousBlobURL) URL.revokeObjectURL(previousBlobURL);
    // Starting playback does not depend on a metadata callback or background timer.
    DOM.audio.load();
  });
  if (!ready || sequence !== loadSequence) return false;
  if (Number.isFinite(resumeTime) && resumeTime > 0) {
    const duration = DOM.audio.duration;
    DOM.audio.currentTime = Number.isFinite(duration)
      ? Math.min(resumeTime, Math.max(0, duration - 0.1)) : resumeTime;
  }
  updateTime();
  savePlaybackPosition();
  syncPlaybackUI();
  highlightActiveTrack();
  return true;
}

// Issue play synchronously after assigning src, including from the ended event.
async function startTrack(index, resumeTime = 0) {
  STATE.currentIndex = index;
  const ready = loadSong(resumeTime);
  const playing = playSong();
  saveState();
  const loaded = await ready;
  await playing;
  return loaded;
}

/* ===== SILENT BACKGROUND CACHE ===== */
// Upcoming songs are saved on the device while the app is active, so a track
// change under a locked screen plays from local storage instead of a new
// network stream that Android throttles in the background.
async function silentCacheSong(song, ahead = false) {

  if (navigator.onLine === false) return;

  // A hidden page must not start a fetch that competes with the live stream.
  // Upcoming songs are still allowed, and so is any fetch while playing locally.
  if (document.visibilityState === "hidden" && !ahead && !currentUsesLocal) return;

  // skip if already downloaded
  if (hasSavedAudio(STATE.downloadedSongs[song.src])) return;

  try {

    const existing = await getSongFromDB(song.src);
    if (hasSavedAudio(existing)) {
      STATE.downloadedSongs[song.src] = existing;
      return;
    }

    recordPlaybackDiagnostic("cache-start", { cacheTrack: song.title, ahead });

    const response = await fetch(song.src, {
      mode: "cors",
      cache: "no-cache"
    });

    if (response.status !== 200) {
      recordPlaybackDiagnostic("cache-failed", { cacheTrack: song.title, reason: "status " + response.status });
      return;
    }

    // bail if user skipped away from this song while fetching
    if (!ahead && STATE.songs[STATE.currentIndex] !== song) return;

    const contentType =
      response.headers.get("content-type") || "";

    if (
      !contentType.includes("audio") &&
      !contentType.includes("mpeg")
    ) {
      recordPlaybackDiagnostic("cache-failed", { cacheTrack: song.title, reason: "content-type " + contentType });
      return;
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      recordPlaybackDiagnostic("cache-failed", { cacheTrack: song.title, reason: "empty" });
      return;
    }

    await saveSongToDB({
      id: song.src,
      title: song.title,
      blob: blob,
      cover: song.cover || COVER,
      downloadedAt: Date.now(),
      isRealDownload: false
    });

    await loadDownloadedSongsMap();

    // no indicator/UI refresh needed — silent cache stays invisible
    console.log("Auto-cached:", song.title);
    recordPlaybackDiagnostic("cache-saved", { cacheTrack: song.title, bytes: blob.size });

  } catch (err) {
    // silent — never interrupt playback
    console.warn("Silent cache failed:", song.title, err);
    recordPlaybackDiagnostic("cache-failed", {
      cacheTrack: song.title,
      reason: (err?.name || "Error") + ": " + (err?.message || "")
    });
  }
}

function getUpcomingIndexes(limit) {
  if (STATE.repeat === "one") return [];
  if (STATE.shuffle) return preparedTrack ? [preparedTrack.index] : [];
  const playlist = getPlaybackPlaylist();
  if (!playlist.length) return [];
  const position = playlist.findIndex(item => item.index === STATE.currentIndex);
  const result = [];
  for (let step = 1; step <= limit; step++) {
    let next = position + step;
    if (next >= playlist.length) {
      if (STATE.repeat !== "all") break;
      next %= playlist.length;
    }
    const index = playlist[next].index;
    if (index !== STATE.currentIndex && !result.includes(index)) result.push(index);
  }
  return result;
}

let cacheAheadRunning = false;
let cacheAheadAgain = false;
async function cacheAheadTracks() {
  if (cacheAheadRunning) { cacheAheadAgain = true; return; }
  cacheAheadRunning = true;
  try {
    do {
      cacheAheadAgain = false;
      const startIndex = STATE.currentIndex;
      for (const index of getUpcomingIndexes(3)) {
        if (STATE.currentIndex !== startIndex) break;
        const song = STATE.songs[index];
        if (song) await silentCacheSong(song, true);
      }
      // The current song is already streaming, so it is saved last.
      const current = STATE.songs[startIndex];
      if (current && STATE.currentIndex === startIndex) await silentCacheSong(current);
    } while (cacheAheadAgain);
  } finally {
    cacheAheadRunning = false;
  }
}

/* ===== PLAY SONG ===== */
function playSong() {
  const song = STATE.songs[STATE.currentIndex];
  if (!song || loadedSongSrc !== song.src) return Promise.resolve(false);
  // A track may have finished saving while it was streaming. Resume it locally.
  if (!currentUsesLocal && hasSavedAudio(STATE.downloadedSongs[song.src])) {
    return startTrack(STATE.currentIndex, DOM.audio.currentTime);
  }
  // A user pressing Play after a network failure should retry the source.
  if (DOM.audio.error) return startTrack(STATE.currentIndex, DOM.audio.currentTime);
  const sequence = loadSequence;
  wantsPlayback = true;
  return DOM.audio.play()

    .then(() => {
      if (sequence !== loadSequence) return false;

      DOM.playBtn.innerHTML =
        '<i class="fas fa-pause"></i>';

      DOM.playBtn.classList.add("pause");

      DOM.cover.classList.add("playing");

      preloadNextTrack();

      savePlaybackState(true);

      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "playing";
      }

      // silently cache current song in background,
      // delayed so it doesn't compete with the <audio>
      // element's own network request for the same file
      const song = STATE.songs[STATE.currentIndex];
      if (song) {
        setTimeout(() => {
          // bail if user has since skipped to a different track
          if (STATE.songs[STATE.currentIndex] === song) cacheAheadTracks();
        }, 1500);
      }
    })

    .catch(err => {
      if (sequence !== loadSequence || err.name === "AbortError") return false;
      recordPlaybackDiagnostic("play-request-failed", {
        errorName: err?.name || "UnknownError",
        errorMessage: String(err?.message || err || "Playback request rejected"),
        visibility: document.visibilityState,
        currentTime: DOM.audio.currentTime,
        readyState: DOM.audio.readyState,
        networkState: DOM.audio.networkState,
        wantsPlayback
      });
      playbackStatus(err.name === "NotAllowedError"
        ? "Tap Play to continue. Your browser paused automatic playback."
        : "Playback stopped. Check your connection or choose a saved song in Downloads.");
      console.error("Playback failed", err);

      DOM.playBtn.innerHTML =
        '<i class="fas fa-play"></i>';

      DOM.playBtn.classList.remove("pause");

      DOM.cover.classList.remove("playing");

      savePlaybackState(false);
    });
}

/* ===== PLAY SONG ===== */
function pauseSong(source = "unspecified"){
  recordPlaybackDiagnostic("pause-request", {
    pauseSource: source,
    requestedBy: "pauseSong",
    playbackBeforePause: !DOM.audio.paused && !DOM.audio.ended,
    wantsPlaybackBeforePause: wantsPlayback
  });
  wantsPlayback = false;

  DOM.audio.pause();

  savePlaybackState(false);

  DOM.playBtn.innerHTML =
    '<i class="fas fa-play"></i>';

  DOM.playBtn.classList.remove("pause");

  DOM.cover.classList.remove("playing");

  if ("mediaSession" in navigator) {
    navigator.mediaSession.playbackState = "paused";
  }
}

/* ===== MEDIA SESSION AND BACKGROUND CONTROLS ===== */
function syncPlaybackUI() {
  const playing = !DOM.audio.paused && !DOM.audio.ended;
  DOM.playBtn.innerHTML = playing ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  DOM.playBtn.classList.toggle("pause", playing);
  DOM.cover.classList.toggle("playing", playing);
  if ("mediaSession" in navigator) navigator.mediaSession.playbackState = playing ? "playing" : "paused";
}
function updateMediaPosition() {
  if (!navigator.mediaSession?.setPositionState || !Number.isFinite(DOM.audio.duration) || DOM.audio.duration <= 0) return;
  try {
    navigator.mediaSession.setPositionState({ duration: DOM.audio.duration,
      position: Math.max(0, Math.min(DOM.audio.currentTime, DOM.audio.duration)), playbackRate: DOM.audio.playbackRate || 1 });
  } catch (err) { console.debug("Media position unavailable", err); }
}
function updateMediaSession() {
  if (!("mediaSession" in navigator)) return;
  const song = STATE.songs[STATE.currentIndex];
  if (!song) return;
  if (typeof MediaMetadata !== "undefined") navigator.mediaSession.metadata = new MediaMetadata({
    title: song.title, artist: "AlatiphA", album: "AlatiphA Music",
    artwork: [{ src: "icon-512.png", sizes: "512x512", type: "image/png" }]
  });
  const actions = {
    play: () => { recordPlaybackDiagnostic("media-session-play-action"); return playSong(); },
    pause: () => { recordPlaybackDiagnostic("media-session-pause-action"); return pauseSong("media-session"); },
    previoustrack: prevSong, nexttrack: nextSong,
    seekto: details => { if (Number.isFinite(details.seekTime)) DOM.audio.currentTime = Math.max(0, Math.min(details.seekTime, DOM.audio.duration || 0)); },
    seekbackward: details => { DOM.audio.currentTime = Math.max(0, DOM.audio.currentTime - (details.seekOffset || 10)); },
    seekforward: details => { DOM.audio.currentTime = Math.min(DOM.audio.duration || 0, DOM.audio.currentTime + (details.seekOffset || 10)); }
  };
  Object.entries(actions).forEach(([action, handler]) => {
    try { navigator.mediaSession.setActionHandler(action, handler); }
    catch (err) { console.debug("Media action unavailable", action); }
  });
  updateMediaPosition();
}
function nextSong() { return advanceTrack("next"); }
function prevSong() { return advanceTrack("prev"); }
function advanceTrack(direction) {
  const index = getNextIndex(direction);
  if (index === null) {
    if (direction === "next") {
      pauseSong("playlist-end");
      playbackStatus(navigator.onLine === false ? "End of saved songs. Enable Repeat all to keep listening." : "End of playlist.");
    }
    return Promise.resolve(false);
  }
  recordPlaybackDiagnostic("track-transition", { direction, nextIndex: index });
  return startTrack(index);
}
DOM.audio.addEventListener("playing", () => {
  syncPlaybackUI();
  DOM.cover.classList.remove("loading");
  playbackStatus(currentUsesLocal ? "Playing from this device" : "Streaming");
});
DOM.audio.addEventListener("pause", syncPlaybackUI);
let pauseRecoverySequence = -1;
let pauseRecoveryAttempts = 0;
let pauseRecoveryPending = false;

function recoverUnexpectedPause(trigger = "pause-event") {
  if (!wantsPlayback || updatePlayback || DOM.audio.ended ||
      !DOM.audio.paused || !loadedSongSrc) return;

  const sequence = loadSequence;
  if (pauseRecoverySequence !== sequence) {
    pauseRecoverySequence = sequence;
    pauseRecoveryAttempts = 0;
    pauseRecoveryPending = false;
  }

  // A failed stream has no source left to resume. Reload it once the page is
  // visible again (never while hidden, where the request would fail again).
  if ((DOM.audio.error || DOM.audio.networkState === 3) &&
      document.visibilityState === "visible" && trigger !== "pause-event") {
    recordPlaybackDiagnostic("dead-source-reload", { trigger });
    startTrack(STATE.currentIndex, DOM.audio.currentTime);
    return;
  }

  // Keep recovery bounded per loaded track. Lifecycle events provide
  // another opportunity after Android brings the PWA back to the foreground.
  const maxAttempts = 4;
  if (pauseRecoveryPending || pauseRecoveryAttempts >= maxAttempts) {
    recordPlaybackDiagnostic("unexpected-pause-recovery-skipped", {
      trigger,
      reason: pauseRecoveryPending ? "attempt-pending" : "attempt-limit",
      attempts: pauseRecoveryAttempts,
      maxAttempts
    });
    return;
  }

  pauseRecoveryAttempts += 1;
  pauseRecoveryPending = true;
  recordPlaybackDiagnostic("unexpected-pause-recovery-attempt", {
    trigger,
    attempt: pauseRecoveryAttempts,
    maxAttempts,
    recoverySequence: sequence,
    visibility: document.visibilityState
  });

  const clearPending = () => {
    if (sequence === pauseRecoverySequence) pauseRecoveryPending = false;
  };

  try {
    Promise.resolve(DOM.audio.play()).then(() => {
      clearPending();
      if (sequence !== loadSequence) return;
      recordPlaybackDiagnostic("unexpected-pause-recovery-success", {
        trigger,
        attempt: pauseRecoveryAttempts,
        visibility: document.visibilityState
      });
    }).catch(err => {
      clearPending();
      recordPlaybackDiagnostic("unexpected-pause-recovery-failed", {
        trigger,
        attempt: pauseRecoveryAttempts,
        errorName: err?.name || "UnknownError",
        errorMessage: String(err?.message || err || "Playback request rejected"),
        visibility: document.visibilityState
      });
    });
  } catch (err) {
    clearPending();
    recordPlaybackDiagnostic("unexpected-pause-recovery-failed", {
      trigger,
      attempt: pauseRecoveryAttempts,
      errorName: err?.name || "UnknownError",
      errorMessage: String(err?.message || err || "Playback request failed"),
      visibility: document.visibilityState
    });
  }
}

DOM.audio.addEventListener("pause", () => {
  const unexpected = wantsPlayback && !updatePlayback && !DOM.audio.ended;
  recordPlaybackDiagnostic("audio-pause-event", {
    unexpected,
    updateInProgress: !!updatePlayback
  });
  if (unexpected) {
    recordPlaybackDiagnostic("unexpected-pause");
    recoverUnexpectedPause();
  }
});
DOM.audio.addEventListener("playing", () => recordPlaybackDiagnostic("playing"));
DOM.audio.addEventListener("waiting", () => recordPlaybackDiagnostic("waiting"));
DOM.audio.addEventListener("stalled", () => recordPlaybackDiagnostic("stalled"));
DOM.audio.addEventListener("suspend", () => recordPlaybackDiagnostic("suspend"));
DOM.audio.addEventListener("canplay", () => DOM.cover.classList.remove("loading"));
DOM.audio.addEventListener("waiting", () => playbackStatus("Buffering…"));
DOM.audio.addEventListener("timeupdate", updateMediaPosition);
DOM.audio.addEventListener("error", () => {
  if (updatePlayback || !loadedSongSrc) return;
  DOM.cover.classList.remove("loading");
  syncPlaybackUI();
  const local = STATE.downloadedSongs[loadedSongSrc];
  if (!currentUsesLocal && hasSavedAudio(local) && wantsPlayback) {
    startTrack(STATE.currentIndex, DOM.audio.currentTime);
  } else playbackStatus(currentUsesLocal
    ? "This saved song could not play. Download it again when online."
    : "Connection lost or song unavailable. Choose a saved song in Downloads.");
});

/* ===== UPDATE REPEAT BUTTON ===== */
function updateRepeatButton() {

  DOM.repeatBtn.classList.remove("active");

  if (STATE.repeat === "off") {
    DOM.repeatBtn.innerHTML = '<i class="fas fa-redo"></i>';
  }

  if (STATE.repeat === "one") {
    DOM.repeatBtn.classList.add("active");
    DOM.repeatBtn.innerHTML = '<i class="fas fa-redo"></i>';
  }

  if (STATE.repeat === "all") {
    DOM.repeatBtn.classList.add("active");
    DOM.repeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
  }
}

/* ===== PRELOAD NEXT TRACK ===== */
function preloadNextTrack() {
  if (document.visibilityState === "hidden") {
    clearPreload();
    return;
  }
  const index = getNextIndex("next");
  const song = index === null ? null : STATE.songs[index];
  if (!song) { clearPreload(); return; }
  const local = STATE.downloadedSongs[song.src];
  if (preparedTrack?.src === song.src && (!!preparedTrack.blobURL === hasSavedAudio(local))) return;
  clearPreload();
  const blobURL = hasSavedAudio(local) ? URL.createObjectURL(local.blob) : null;
  preparedTrack = { src: song.src, index, blobURL };
  STATE.nextBufferAudio.preload = "auto";
  STATE.nextBufferAudio.src = blobURL || song.src;
  STATE.nextBufferAudio.load();
}

/* ===== SAVE STATE ===== */
function saveState(){
  localStorage.setItem("index", STATE.currentIndex);
}

/* ===== SAVE PLAYLIST STATE ===== */
function savePlaybackState(isPlaying) {
  savePlaybackPosition();
  localStorage.setItem("isPlaying", isPlaying);
}

/* ===== RENDER LIST ===== */
function renderList(filter=""){
  if (["faq", "about"].includes(STATE.view)) return;
  parkUpdatePanel();

  DOM.list.innerHTML = "";

  const playlist = getCurrentPlaylist();

  playlist.forEach(item => {

    const song = item.song;
    const i = item.index;

    const hasFilter = filter.trim() !== "";
    const isMatch = song.title.toLowerCase().includes(filter.toLowerCase());
    const isCurrent = i === STATE.currentIndex;

// Only filter when user is actually searching
if (hasFilter && !isMatch && !isCurrent) return;

    const div = document.createElement("div");
    div.className = "song";
    
    if (isDownloaded(i)) {
  div.classList.add("downloaded");
}

    div.dataset.index = i;

    const isFav = STATE.favorites.includes(i);

    const duration = STATE.durations[i];

div.innerHTML = `
  <img src="${song.cover || COVER}">
  <span>${song.title}</span>

  <div class="song-right">
    <span class="duration">
      ${duration ? formatTime(duration) : "…"}
    </span>

    <button class="heart ${isFav ? "liked" : ""}">
      <i class="${isFav ? "fas" : "far"} fa-heart"></i>
    </button>
  </div>
`;

    // play
    div.onclick = async (e) => {

  if (e.target.closest(".heart")) return;

  if (navigator.onLine === false && !isOfflineAvailable(i)) {
    playbackStatus("This song is not saved. Choose a song from Downloads.");
    return;
  }
  capturePlaybackQueue();
  clearPreload();
  if (STATE.currentIndex === i) {
    // toggle play/pause instead
    DOM.audio.paused ? playSong() : pauseSong("song-list-control");
    return;
  }

  await startTrack(i);
};

    // favorite
    div.querySelector(".heart").onclick = (e)=>{
      e.stopPropagation();

      if(STATE.favorites.includes(i)){
        STATE.favorites =
          STATE.favorites.filter(x=>x!==i);
      }else{
        STATE.favorites.push(i);
      }

      localStorage.setItem(
        "favorites",
        JSON.stringify(STATE.favorites)
      );

      // Update only this heart in-place — no scroll jump
      const isFav = STATE.favorites.includes(i);
      const heartBtn = e.currentTarget;
      heartBtn.className = "heart" + (isFav ? " liked" : "");
      heartBtn.innerHTML = `<i class="${isFav ? "fas" : "far"} fa-heart"></i>`;

      // If in favorites-only view, remove row when unfavorited
      if (STATE.showFavoritesOnly && !isFav) {
        const row = heartBtn.closest(".song");
        if (row) row.remove();
      }
    };

    DOM.list.appendChild(div);
  });

}

/* ===== UPDATE MARQUEE ===== */
function updateMarquee() {

  const span = DOM.title.querySelector("span");
  if (!span) return;

  // reset first
  DOM.title.classList.remove("marquee");
  span.style.animationDuration = "0s";

  // WAIT for layout to settle properly
  setTimeout(() => {

    const textWidth = span.scrollWidth;
    const containerWidth = DOM.title.clientWidth;

    // debug (optional)
    // console.log({ textWidth, containerWidth });

    if (textWidth > containerWidth) {

      // slower base speed
let speed = 30;

// even slower in mini player (feels more natural)
if (STATE.isMini) speed = 22;

const gap = STATE.isMini ? 40 : 60;
const distance = textWidth + gap;

// minimum duration so short overflow doesn't rush
let duration = distance / speed;
duration = Math.max(duration, 6); // never faster than 6s

span.style.animationDuration = duration + "s";

      span.style.animationDuration = duration + "s";

      DOM.title.classList.add("marquee");
    }

  }, 50); // small delay is key
}

/* ===== UPDATE TIME ===== */
function updateTime(){
  if(!DOM.audio.duration) return;

  if (!STATE.isSeeking) {
  DOM.progress.style.width =
    (DOM.audio.currentTime / DOM.audio.duration) * 100 + "%";
}

  DOM.time.textContent =
    formatTime(DOM.audio.currentTime) +
    " / " +
    formatTime(DOM.audio.duration);
}

/* ===== FORMAT TIME ===== */
function formatTime(s) {

  if (
    s === undefined ||
    s === null ||
    isNaN(s) ||
    !isFinite(s)
  ) {
    return "0:00";
  }

  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);

  return m + ":" + (sec < 10 ? "0" : "") + sec;
}

function getPlaylistByTag(tag){

  const normalized = (tag || "").toLowerCase();

  return STATE.songs
    .map((song, index) => ({ song, index }))
    .filter(item => {

      if(normalized === "all") return true;

      if(!item.song.tags) return false;

      return item.song.tags
        .map(t => t.toLowerCase())
        .includes(normalized);

    });
}

/* ===== GET CURRENT PLAYLIST ===== */
function getCurrentPlaylist(){

  // DOWNLOADS VIEW — includes real downloads AND silently cached songs
  if (STATE.view === "downloads") {

    return STATE.songs
      .map((song, index) => ({ song, index }))
      .filter(item => isOfflineAvailable(item.index));
  }

  // FAVORITES VIEW
  if (STATE.showFavoritesOnly){

    return STATE.songs
      .map((song,index)=>({song,index}))
      .filter(item => STATE.favorites.includes(item.index));
  }

  // NORMAL PLAYLISTS
  return getPlaylistByTag(STATE.activePlaylist);
}

// FAQ is a view of the current document, so the audio element stays alive.
let faqPreviousView = "home";
function closeFaq() {
  if (history.state?.alatiphyFaq) history.back();
  else switchView(faqPreviousView);
}
function renderFaq() {
  parkUpdatePanel();
  STATE.view = "faq";
  DOM.list.replaceChildren(document.getElementById("faq-template").content.cloneNode(true));
  const faq = DOM.list.querySelector(".faq-inline");
  faq.querySelector(".backLink").onclick = event => {
    event.preventDefault();
    closeFaq();
  };
  faq.querySelectorAll(".faqQuestion").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.onclick = () => {
      const item = button.closest(".faqItem");
      const open = item.classList.contains("open");
      faq.querySelectorAll(".faqItem").forEach(other => {
        other.classList.remove("open");
        other.querySelector(".faqQuestion").setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("open", !open);
      button.setAttribute("aria-expanded", String(!open));
    };
  });
  const theme = faq.querySelector("#faq-theme-toggle");
  theme.onclick = () => {
    setTheme(document.body.classList.contains("theme-dark") ? "light" : "dark");
  };
  const copy = faq.querySelector("#faq-copy-btn");
  if (copy) copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText("0243443688");
      copy.textContent = "Copied!";
      setTimeout(() => { copy.textContent = "Copy Number"; }, 2000);
    } catch (err) { copy.textContent = "Copy failed. Try again."; }
  };
  updateActiveTab();
}
document.getElementById("faq-link").onclick = event => {
  event.preventDefault();
  if (STATE.view === "faq") return;
  faqPreviousView = STATE.view;
  DOM.sideMenu.classList.remove("open");
  DOM.overlay.classList.remove("show");
  history.pushState({ ...history.state, alatiphyFaq: true }, "");
  renderFaq();
};

// SWITCH VIEW HELPER 

function resetUIState() {
  DOM.search.value = "";
  DOM.clearBtn.style.display = "none";
}

// SWITCH VIEW 
function switchView(view) {
  parkUpdatePanel();

  STATE.view = view;

  if (view === "faq") { renderFaq(); return; }

  resetUIState();

  // RESET FAVORITES MODE
  STATE.showFavoritesOnly = false;

  if (view === "home") {

    STATE.activePlaylist = "all";

    renderList();

    setTimeout(highlightActiveTrack, 50);
  }

  else if (view === "favorites") {

    STATE.showFavoritesOnly = true;

    renderList();

    setTimeout(highlightActiveTrack, 50);
  }

  else if (view === "downloads") {

    renderDownloads();
  }

  else if (view === "about") {

    showAbout();
  }

  updateActiveTab();
}


/* =========================
   RENDER DOWNLOADS
========================= */

async function renderDownloads() {
  parkUpdatePanel();

  DOM.list.innerHTML =
    `<div style="padding:15px;">
      Loading downloads...
    </div>`;

  try {

    const downloads = await getAllDownloadedSongs();
    if (STATE.view !== "downloads") return;

    DOM.list.innerHTML = "";

    if (!Object.values(STATE.downloadedSongs).some(hasSavedAudio)) {

      DOM.list.innerHTML =
        `<div style="padding:15px;">
          No offline songs yet
        </div>`;

      return;
    }

    STATE.songs.forEach((song, originalIndex) => {

  const download =
    STATE.downloadedSongs[song.src];

  if (!hasSavedAudio(download)) return;

      const div = document.createElement("div");

      div.className = "song";

      if (download.isRealDownload) {
        div.classList.add("downloaded");
      }

      div.dataset.index = originalIndex;

      const isFav =
        STATE.favorites.includes(originalIndex);

      div.innerHTML = `
        <img src="${song.cover || COVER}">

        <span>${song.title}</span>

        <div class="song-right">

          <button class="heart ${isFav ? "liked" : ""}">
            <i class="${isFav ? "fas" : "far"} fa-heart"></i>
          </button>

        </div>
      `;

      // PLAY
      div.onclick = async (e) => {

  if (e.target.closest(".heart")) return;

  if (navigator.onLine === false && !isOfflineAvailable(originalIndex)) {
    playbackStatus("This song is not saved. Choose a song from Downloads.");
    return;
  }
  capturePlaybackQueue();
  clearPreload();
  if (STATE.currentIndex === originalIndex) {
    DOM.audio.paused ? playSong() : pauseSong();
    return;
  }
  await startTrack(originalIndex);
};

      // FAVORITE
      div.querySelector(".heart").onclick = (e) => {

        e.stopPropagation();

        if (STATE.favorites.includes(originalIndex)) {

          STATE.favorites =
            STATE.favorites.filter(
              x => x !== originalIndex
            );

        } else {

          STATE.favorites.push(originalIndex);
        }

        localStorage.setItem(
          "favorites",
          JSON.stringify(STATE.favorites)
        );

        renderDownloads();
      };

      DOM.list.appendChild(div);
    });

    highlightActiveTrack();

  } catch (err) {

    console.error(err);

    DOM.list.innerHTML =
      `<div style="padding:15px;">
        Failed to load downloads
      </div>`;
  }
}
  

/* =========================
   ***** ABOUT *****
========================= */

// Keep the same update controls and listeners alive as views are rendered.
function parkUpdatePanel() {
  const panel = document.getElementById("app-updates");
  const storage = document.getElementById("about-update-storage");
  if (panel && storage && panel.parentElement !== storage) storage.appendChild(panel);
}

function showAbout() {
  parkUpdatePanel();
  DOM.list.innerHTML = `
    <section class="about-page" aria-labelledby="about-heading">
      <header class="about-identity">
        <img src="icon-192.png" alt="" width="48" height="48">
        <div><h1 id="about-heading">Alatiphy</h1><p>Version ${APP_VERSION}</p></div>
      </header>
      <p class="about-description">Original music by AlatiphA. Stream your favorites and listen offline.</p>
      <button type="button" id="about-open-faq" class="about-guide">
        <i class="fa-regular fa-circle-question" aria-hidden="true"></i>
        <span>Help &amp; FAQ</span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>
      <div id="about-update-slot"></div>
      <details class="about-card about-features">
        <summary>What Alatiphy can do</summary>
        <div class="about-feature-content">
        <h3>Playback</h3>
        <ul>
          <li>Play, pause, skip to next/previous track</li>
          <li>Seek bar with click and drag support (mouse and touch)</li>
          <li>Real-time playback time display (current / total)</li>
          <li>Next track preloading for smooth transitions</li>
          <li>Restores the last played track and playback position on relaunch</li>
        </ul>

        <h3>Repeat &amp; Shuffle</h3>
        <ul>
          <li><strong>Repeat Off</strong> — Plays through the playlist once and stops</li>
          <li><strong>Repeat One</strong> — Loops the current track indefinitely</li>
          <li><strong>Repeat All</strong> — Loops the entire playlist</li>
          <li><strong>Shuffle</strong> — Randomly selects the next track without repeating the current one</li>
        </ul>

        <h3>Volume &amp; Mute</h3>
        <ul>
          <li>Volume slider with persistent state across sessions</li>
          <li>Mute/unmute toggle with icon feedback</li>
          <li>Volume and mute state saved to localStorage</li>
        </ul>

        <h3>Song List &amp; Playlists</h3>
        <ul>
          <li>Filter tabs: <strong>All Songs</strong>, <strong>Recently Added</strong>, <strong>Rap</strong>, <strong>R&amp;B</strong>, <strong>Remix</strong>, <strong>Afrobeats</strong></li>
          <li><strong>Favorites</strong> tab to save songs across sessions</li>
          <li>Song duration displayed per track and cached after first scan</li>
          <li>Active track highlighted and automatically scrolled into view</li>
        </ul>

        <h3>Search</h3>
        <ul>
          <li>Live search filters the current playlist as you type</li>
          <li>Currently playing track always remains visible</li>
          <li>Clear button instantly resets the search</li>
        </ul>

        <h3>Player UI</h3>
        <ul>
          <li>Animated spinning vinyl artwork with loading glow</li>
          <li>Scrolling marquee for long song titles</li>
          <li>Mini player mode with swipe-to-expand support</li>
          <li>Collapse/expand button always accessible</li>
        </ul>

        <h3>Swipe Gestures (Mobile)</h3>
        <ul>
          <li>Swipe left/right to skip tracks</li>
          <li>Swipe down to collapse into mini player</li>
          <li>Swipe up to expand the player</li>
          <li>Velocity-based gesture detection</li>
          <li>Interactive controls ignore swipe gestures</li>
        </ul>

        <h3>Downloads &amp; Offline</h3>
        <ul>
          <li>Download tracks through the player menu</li>
          <li>Downloads stored in IndexedDB for offline playback</li>
          <li>Downloaded songs play directly from local storage</li>
          <li>Downloaded tracks display a download indicator</li>
          <li>Dedicated Downloads view in the sidebar</li>
        </ul>

        <h3>Share</h3>
        <ul>
          <li>Share tracks from the player menu</li>
          <li>Uses the native Web Share API on supported devices</li>
          <li>Falls back to copying the link on desktop browsers</li>
        </ul>

        <h3>PWA &amp; Install</h3>
        <ul>
          <li>Installable on Android, Samsung Browser, Chrome, and iOS Safari</li>
          <li>Native install banner on Android/Desktop</li>
          <li>Step-by-step Add to Home Screen guide for iOS</li>
          <li>Install prompt shown only once</li>
          <li>Service Worker for offline caching and updates</li>
          <li>Web App Manifest with icons, theme colour, and standalone mode</li>
        </ul>

        <h3>Sidebar Navigation</h3>
        <ul>
          <li>Slide-in navigation drawer</li>
          <li>Views: <strong>Home</strong>, <strong>Favorites</strong>, <strong>Downloads</strong>, <strong>About</strong></li>
          <li>Tap outside the sidebar to close</li>
          <li>About section pinned to the bottom with app icon, version, and developer credit</li>
        </ul>

        <h3>Theme</h3>
        <ul>
          <li>Auto, Light, and Dark mode — follows system preference by default with manual override</li>
          <li>Warm gold/brown accent colour</li>
        </ul>


        </div>
      </details>
      <section class="about-card about-developer" aria-labelledby="about-developer-heading">
        <h2 id="about-developer-heading">Made by AlatiphA</h2>
        <p>Abdul-Latif Ahmed</p>
        <div class="about-developer-links">
          <a href="https://alatipha.blogspot.com" target="_blank" rel="noopener">Website <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
          <a href="mailto:alatipha@ymail.com">Get in touch <i class="fa-regular fa-envelope" aria-hidden="true"></i></a>
        </div>
      </section>
      <section class="about-card playback-diagnostics-card" aria-labelledby="playback-diagnostics-heading">
        <h2 id="playback-diagnostics-heading">Playback diagnostics</h2>
        <p>After playback stops with the screen locked, reopen Alatiphy and copy the diagnostic log.</p>
        <button type="button" id="copyPlaybackDiagnostics" class="playback-diagnostics-btn">Copy playback diagnostics</button>
        <button type="button" id="downloadPlaybackDiagnostics" class="playback-diagnostics-btn">Show diagnostics text</button>
        <p id="playbackDiagnosticsStatus" class="playback-diagnostics-help" role="status" aria-live="polite"></p>
        <textarea id="playbackDiagnosticsOutput" class="playback-diagnostics-output" rows="10" readonly hidden aria-label="Playback diagnostics text"></textarea>
      </section>
      <footer class="about-copyright">&copy; 2026 AlatiphA. All rights reserved.</footer>
    </section>`;
  document.getElementById("about-update-slot").appendChild(document.getElementById("app-updates"));
  document.getElementById("about-open-faq").onclick = () => document.getElementById("faq-link").click();
  document.getElementById("copyPlaybackDiagnostics").onclick = copyPlaybackDiagnostics;
  document.getElementById("downloadPlaybackDiagnostics").onclick = downloadPlaybackDiagnostics;
}


/* =========================
   NAVIGATION 
========================= */

/* 🔥 SOURCE OF TRUTH FOR NAVIGATION */
function getNextIndex(direction = "next") {

  const playlist = getPlaybackPlaylist();
  if (!playlist.length) return null;

  let currentPos = playlist.findIndex(
    item => item.index === STATE.currentIndex
  );

  // Current song isn't part of this view's playlist
  // (e.g. playing a song from "All Songs" then switching
  // to Downloads/Favorites where that song doesn't appear).
  // Treat it as "before the first song" so Next/Prev still
  // works instead of breaking playback.
  if (currentPos === -1) {
    currentPos = direction === "next" ? -1 : 0;
  }

  // REPEAT ONE
  if (STATE.repeat === "one" && playlist.some(item => item.index === STATE.currentIndex)) {
    return STATE.currentIndex;
  }

  // SHUFFLE
  if (STATE.shuffle) {
    if (direction === "next" && preparedTrack && playlist.some(item => item.index === preparedTrack.index)) return preparedTrack.index;

    if (playlist.length === 1) return playlist[0].index;

    let newPos;

    do {
      newPos = Math.floor(Math.random() * playlist.length);
    } while (playlist[newPos].index === STATE.currentIndex);

    return playlist[newPos].index;
  }

  // NORMAL MOVE
  let newPos = direction === "next"
    ? currentPos + 1
    : currentPos - 1;

  // REPEAT ALL
  if (STATE.repeat === "all") {
    if (newPos >= playlist.length) newPos = 0;
    if (newPos < 0) newPos = playlist.length - 1;
  }

  // REPEAT OFF
  if (STATE.repeat === "off") {
    if (newPos >= playlist.length || newPos < 0) {
      return null;
    }
  }

  return playlist[newPos].index;
}

//SHUFFLE 
function updateShuffleButton() {
  DOM.shuffleBtn.classList.toggle("active", STATE.shuffle);
}

//VOLUME & MUTE 
function updateVolumeUI() {

  DOM.volume.value = STATE.isMuted ? 0 : STATE.lastVolume;

  if (STATE.isMuted || STATE.lastVolume === 0) {
    DOM.muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    DOM.muteBtn.classList.add("active");
  } else {
    DOM.muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    DOM.muteBtn.classList.remove("active");
  }
}

function applyVolume() {

  DOM.audio.volume = STATE.isMuted ? 0 : STATE.lastVolume;

  updateVolumeUI();
}

//TIME UPDATER 
function seek(e) {

  const rect = DOM.bar.getBoundingClientRect();
  const x = e.touches ? e.touches[0].clientX : e.clientX;

  let percent = (x - rect.left) / rect.width;

  percent = Math.max(0, Math.min(1, percent));

  DOM.progress.style.width = (percent * 100) + "%";

  if (DOM.audio.duration) {
    DOM.audio.currentTime = percent * DOM.audio.duration;
  }
}

DOM.bar.addEventListener("click", seek);

//Start dragging
DOM.bar.addEventListener("mousedown", (e) => {
  STATE.isSeeking = true;
  seek(e);
});

DOM.bar.addEventListener("touchstart", (e) => {
  STATE.isSeeking = true;
  seek(e);
});

//Move while dragging
document.addEventListener("mousemove", (e) => {
  if (!STATE.isSeeking) return;
  seek(e);
});

document.addEventListener("touchmove", (e) => {
  if (!STATE.isSeeking) return;
  seek(e);
});

//End dragging
document.addEventListener("mouseup", () => {
  STATE.isSeeking = false;
});

document.addEventListener("touchend", () => {
  STATE.isSeeking = false;
});

//Prevent page scroll while dragging on mobile:
DOM.bar.addEventListener("touchmove", (e) => {
  if (STATE.isSeeking) e.preventDefault();
}, { passive: false });

//HIGHLIGHTING TRACKS
function highlightActiveTrack() {

  const current = document.querySelector(".song.active");
  if (current) current.classList.remove("active");

  const active = DOM.list.querySelector(
    `.song[data-index="${STATE.currentIndex}"]`
  );

  if (active) {
    active.classList.add("active");

    requestAnimationFrame(() => {
      active.scrollIntoView({
        block: "nearest",
        behavior: "smooth"
      });
    });
  }
}

/* ===== DEBOUNCE ===== */
function debounce(fn, delay = 200) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const handleSearch = debounce((value) => {
  renderList(value);

  // only scroll when search is empty
  if (!value) {
    setTimeout(() => {
      highlightActiveTrack();
    }, 50);
  }
}, 200);


/* ===== GET CURRENT SONG ===== */
function getCurrentSong() {
  return STATE.songs[STATE.currentIndex] || null;
}

/* ===== DOWNLOADED ===== */
function isDownloaded(index) {

  const song = STATE.songs[index];
  if (!song) return false;

  const entry = STATE.downloadedSongs[song.src];
  return hasSavedAudio(entry) && !!entry.isRealDownload;
}

// True for a REAL download OR a silently cached song —
// anything already stored locally and playable offline.
// Used for the Downloads view's song list and navigation.
// Does NOT drive the ⬇ indicator — that stays tied to
// isDownloaded() (real downloads only).
function isOfflineAvailable(index) {

  const song = STATE.songs[index];
  if (!song) return false;

  return hasSavedAudio(STATE.downloadedSongs[song.src]);
}

async function loadDownloadedSongsMap() {

  try {

    const downloads = await getAllDownloadedSongs();

    STATE.downloadedSongs = {};

    downloads.forEach(item => {
      if (hasSavedAudio(item)) STATE.downloadedSongs[item.id] = item;
    });

  } catch (err) {

    console.error("Failed loading download map", err);
  }
}


window.addEventListener("offline", () => {
  clearPreload(); preloadNextTrack();
  if (!currentUsesLocal && loadedSongSrc) playbackStatus("Offline. The current stream may stop; saved songs remain available in Downloads.");
});
window.addEventListener("online", () => { clearPreload(); preloadNextTrack(); });

// =======================
// SWIPE GESTURES
// =======================

DOM.player.addEventListener("touchstart", (e) => {

  STATE.isSwipeAllowed = !e.target.closest(
    ".bar, #volume, button, input"
  );

  if (!STATE.isSwipeAllowed) return;

  const touch = e.touches[0];

  STATE.touchStartX = touch.clientX;
  STATE.touchStartY = touch.clientY;
  STATE.touchStartTime = Date.now();
});

DOM.player.addEventListener("touchend", (e) => {

  if (!STATE.isSwipeAllowed || STATE.isSeeking) return;

  const touch = e.changedTouches[0];

  STATE.touchEndX = touch.clientX;
  STATE.touchEndY = touch.clientY;

  const timeTaken = Date.now() - STATE.touchStartTime;

  handleSwipe(timeTaken);
});

function handleSwipe(timeTaken) {

  const dx = STATE.touchEndX - STATE.touchStartX;
  const dy = STATE.touchEndY - STATE.touchStartY;

  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  // distance thresholds
  const minDistance = 60;

  // velocity (px per ms)
  const velocityX = absX / timeTaken;
  const velocityY = absY / timeTaken;

  // fast swipe threshold
  const fastSwipe = 0.4;

  // ignore tiny movement
  if (absX < 20 && absY < 20) return;

  // HORIZONTAL
  if (absX > absY) {

    const isFast = velocityX > fastSwipe;

    if (absX > minDistance || isFast) {

      if (dx < 0) nextSong();
      else prevSong();
    }
  }

  // VERTICAL
  else {

    const isFast = velocityY > fastSwipe;

    if (absY > minDistance || isFast) {

      if (dy > 0) {
        // DOWN → COLLAPSE
        STATE.isMini = true;
        DOM.player.classList.add("mini");
        document.querySelector(".app").classList.add("mini-player");
        updateCollapseIcon();
           setTimeout(updateMarquee, 80);
      } else {
        // UP → EXPAND
        STATE.isMini = false;
        DOM.player.classList.remove("mini");
        document.querySelector(".app").classList.remove("mini-player");
        updateCollapseIcon();
          setTimeout(updateMarquee, 80);
      }
    }
  }
}


// =======================
// EVENTS
// =======================

DOM.playBtn.onclick = () => {
  DOM.audio.paused ? playSong() : pauseSong("player-button");
};

// On-screen and lock-screen buttons share one playback queue.
document.getElementById("next").onclick = nextSong;
document.getElementById("prev").onclick = prevSong;

DOM.clearBtn.onclick = () => {

  DOM.search.value = "";

  DOM.clearBtn.style.display = "none";

  renderList("");

setTimeout(() => {
  highlightActiveTrack();
}, 50);

  DOM.search.focus();
};

DOM.audio.addEventListener("timeupdate", updateTime);

// Track transitions issue play immediately, without waiting on UI work or timers.
DOM.audio.addEventListener("ended", () => {
  recordPlaybackDiagnostic("track-ended");
  if (STATE.repeat === "one") {
    DOM.audio.currentTime = 0;
    playSong();
  } else nextSong();
});

// MENU
if (DOM.menuToggle && DOM.overlay && DOM.sideMenu) {

  DOM.menuToggle.onclick = () => {
    DOM.sideMenu.classList.add("open");
    DOM.overlay.classList.add("show");
  };

  DOM.overlay.onclick = () => {
    DOM.sideMenu.classList.remove("open");
    DOM.overlay.classList.remove("show");
  };
}

// SIDE MENU NAVIGATION 
document.querySelectorAll(".menu-item").forEach(btn => {
  btn.onclick = () => {

    const view = btn.dataset.view;
    STATE.view = view;

    DOM.sideMenu.classList.remove("open");
    DOM.overlay.classList.remove("show");

    switchView(view);
  };
});


// COLLAPSE PLAYER
function updateCollapseIcon() {
  const icon = DOM.collapseBtn.querySelector("i");
  if (!icon) return;
  icon.className = STATE.isMini
    ? "fas fa-chevron-up"
    : "fas fa-chevron-down";
}

DOM.collapseBtn.onclick = () => {

  STATE.isMini = !STATE.isMini;

  DOM.player.classList.toggle("mini", STATE.isMini);
  document.querySelector(".app").classList.toggle("mini-player", STATE.isMini);
  updateCollapseIcon();

  // re-measure title after layout change
  setTimeout(updateMarquee, 80);
};


//TAB CLICK LOGIC 
document.querySelectorAll(".tab-btn[data-playlist]").forEach(btn => {

  btn.onclick = function(){

    // RETURN TO HOME VIEW
    STATE.view = "home";

    STATE.showFavoritesOnly = false;

    STATE.activePlaylist =
      this.dataset.playlist.toLowerCase();

    renderList(DOM.search.value);

    highlightActiveTrack();

    updateActiveTab();
  };

});

//FAVORITES TAB 
DOM.tabFavorites.onclick = ()=>{

  STATE.view = "favorites";

  STATE.showFavoritesOnly = true;

  renderList(DOM.search.value);

  highlightActiveTrack();

  updateActiveTab();
};

//ACTIVE TAB HIGHLIGHT 
function updateActiveTab(){

  document.querySelectorAll(".tab-btn")
    .forEach(btn => btn.classList.remove("active"));

  // Downloads/About aren't filter tabs — no tab should be highlighted
  if (["downloads", "about", "faq"].includes(STATE.view)) {
    return;
  }

  if(STATE.showFavoritesOnly){
    DOM.tabFavorites.classList.add("active");
    return;
  }

  const btn = [...document.querySelectorAll(".tab-btn[data-playlist]")]
    .find(b => b.dataset.playlist.toLowerCase() === STATE.activePlaylist);

  if(btn) btn.classList.add("active");
}

//SHUFFLE 
DOM.shuffleBtn.onclick = () => {

  STATE.shuffle = !STATE.shuffle;

  localStorage.setItem("shuffle", STATE.shuffle);

  clearPreload();
  preloadNextTrack();
  updateShuffleButton();
  
};

//REPEAT 
DOM.repeatBtn.onclick = () => {

  if (STATE.repeat === "off") {
    STATE.repeat = "one";
  }
  else if (STATE.repeat === "one") {
    STATE.repeat = "all";
  }
  else {
    STATE.repeat = "off";
  }

  localStorage.setItem("repeat", STATE.repeat);

  clearPreload();
  preloadNextTrack();
  updateRepeatButton();
};

//VOLUME SLIDER
DOM.volume.oninput = () => {

  STATE.lastVolume = parseFloat(DOM.volume.value);
  STATE.isMuted = STATE.lastVolume === 0;

  localStorage.setItem("volume", STATE.lastVolume);
  localStorage.setItem("muted", STATE.isMuted);

  applyVolume();
};

//MUTE
DOM.muteBtn.onclick = () => {

  STATE.isMuted = !STATE.isMuted;

  localStorage.setItem("muted", STATE.isMuted);

  applyVolume();
};


DOM.search.oninput = (e) => {

  const value = e.target.value;

  DOM.clearBtn.style.display = value ? "flex" : "none";

  handleSearch(value);
};

//PLAYER MENU
DOM.menuBtn.onclick = (e) => {

  e.stopPropagation();

  const rect = DOM.menuBtn.getBoundingClientRect();

  DOM.menuPopup.style.right =
    (window.innerWidth - rect.right) + "px";

  DOM.menuPopup.style.bottom =
    (window.innerHeight - rect.top + 10) + "px";

  DOM.menuPopup.style.display =
    DOM.menuPopup.style.display === "flex"
      ? "none"
      : "flex";
};

// close when clicking outside
document.addEventListener("click", () => {
  DOM.menuPopup.style.display = "none";
});

// prevent closing when clicking inside menu
DOM.menuPopup.onclick = (e) => {
  e.stopPropagation();
};

// Menu Download 
// MENU DOWNLOAD
// MENU DOWNLOAD
DOM.menuDownload.onclick = async () => {

  try {

    const song = getCurrentSong();

    if (!song) return;

    DOM.menuDownload.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Downloading...';

    // already a REAL download?
    const existing = await getSongFromDB(song.src);

    const needsRepair = loadedSongSrc === song.src && !!DOM.audio.error;
    if (hasSavedAudio(existing) && existing.isRealDownload && !needsRepair) {

      alert("Song already downloaded");

      DOM.menuDownload.innerHTML =
        '<i class="fas fa-download"></i> Download';

      return;
    }

    let blob;

    // reuse silently cached blob if we already have it — avoids re-fetching
    if (hasSavedAudio(existing) && !needsRepair) {

      blob = existing.blob;

    } else {

      // FETCH SONG
      const response = await fetch(song.src, {
        mode: "cors",
        cache: "no-cache"
      });

      if (response.status !== 200) {
        throw new Error(
          "Server blocked download or file unavailable"
        );
      }

      // validate content
      const contentType =
        response.headers.get("content-type") || "";

      if (
        !contentType.includes("audio") &&
        !contentType.includes("mpeg")
      ) {
        throw new Error("Invalid audio response");
      }

      // CONVERT TO BLOB
      blob = await response.blob();

      if (!blob || blob.size === 0) {
        throw new Error("Empty download");
      }
    }

    // SAVE / UPGRADE TO REAL DOWNLOAD IN INDEXEDDB
    await saveSongToDB({

      id: song.src,
      title: song.title,
      blob: blob,
      cover: song.cover || COVER,
      downloadedAt: Date.now(),
      isRealDownload: true
    });

    // REFRESH MEMORY MAP
    await loadDownloadedSongsMap();

    if (needsRepair) await loadSong(DOM.audio.currentTime);

    // SAVE ACTUAL FILE TO DEVICE DOWNLOADS FOLDER
    saveBlobToDeviceDownloads(blob, song.title);

    alert("Song downloaded for offline use");

    // refresh UI
    renderList(DOM.search.value);
    highlightActiveTrack();

    if (STATE.view === "downloads") {
      renderDownloads();
    }

  } catch (err) {

    console.error(err);

    alert("Download failed");

  } finally {

    DOM.menuDownload.innerHTML =
      '<i class="fas fa-download"></i> Download';

    DOM.menuPopup.style.display = "none";
  }
};

/* ===== SAVE BLOB AS REAL FILE TO DEVICE DOWNLOADS ===== */
function saveBlobToDeviceDownloads(blob, title) {

  try {

    const safeName =
      (title || "song")
        .replace(/[\\/:*?"<>|]/g, "")
        .trim() + ".mp3";

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => URL.revokeObjectURL(url), 4000);

  } catch (err) {
    console.error("Failed to save file to downloads", err);
  }
}

//Share
DOM.menuShare.onclick = async () => {

  const song = getCurrentSong();
  if (!song) return;

  const shareData = {
    title: song.title,
    text: "Listen to this track on AlatiphA Music",
    url: song.src
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(song.src);
      alert("Link copied to clipboard");
    }
  } catch (err) {
    console.log("Share failed", err);
  }

  DOM.menuPopup.style.display = "none";
};

  
// =======================
document.getElementById("copyPlaybackDiagnostics")?.addEventListener("click", copyPlaybackDiagnostics);

// INIT
// =======================

async function init(){

  await openDatabase();
  await loadDownloadedSongsMap();

  renderList();

  const wasPlaying = restoredPlayback
    ? restoredPlayback.playing
    : localStorage.getItem("isPlaying") === "true";
  const songReady = loadSong(restoredPlayback?.time || 0);

  // 🔥 Force UI sync AFTER everything is ready
  setTimeout(() => {
    highlightActiveTrack();
    updateMarquee();
  }, 50);

  updateActiveTab();
  
  STATE.shuffle =
  JSON.parse(localStorage.getItem("shuffle")) || false;

updateShuffleButton();
  updateRepeatButton();
  applyVolume();
  loadDurations();

  DOM.clearBtn.style.display = "none";
  
  // Reveal the app even if the audio server is slow. Resume only after seeking.
  songReady.then(() => {
    if (wasPlaying) playSong();
  });

  // Reveal UI now that songs are rendered
  document.body.classList.add("app-ready");
}

/* ===== CLEAR DATA ===== */
function clearAllData() {

  const confirmed = window.confirm(
    "This will delete all downloaded songs, favorites, playback history, and app cache. Continue?"
  );

  if (!confirmed) return;

  clearingData = true;

  const tasks = [];

  // 1. Wipe localStorage (theme, favorites, volume, durations, etc.)
  try {
    localStorage.clear();
  } catch (e) {
    console.log("localStorage clear failed", e);
  }

  // 2. Delete downloaded songs (IndexedDB)
  tasks.push(
    new Promise((resolve) => {
      const req = indexedDB.deleteDatabase(DB.name);
      req.onsuccess = resolve;
      req.onerror = resolve;
      req.onblocked = resolve;
    })
  );

  // 3. Delete service worker caches
  if ("caches" in window) {
    tasks.push(
      caches.keys().then((keys) =>
        Promise.all(keys.map((key) => caches.delete(key)))
      )
    );
  }

  // 4. Unregister service worker(s)
  if ("serviceWorker" in navigator) {
    tasks.push(
      navigator.serviceWorker.getRegistrations().then((regs) =>
        Promise.all(regs.map((reg) => reg.unregister()))
      )
    );
  }

  Promise.all(tasks).finally(() => {
    window.location.reload();
  });
}

const clearDataBtn = document.getElementById("clear-data-btn");
if (clearDataBtn) {
  clearDataBtn.addEventListener("click", clearAllData);
}

init();

})();
