const languageButton = document.querySelector("#language");
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("#site-nav");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
});
navigation.addEventListener("click", closeMenu);
document.addEventListener("click", event => {
  if (!event.target.closest(".topbar")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(max-width:700px)").addEventListener("change", closeMenu);

function revealLinkedRecord() {
  const record = document.getElementById(location.hash.slice(1));
  const group = record?.closest(".record-group");
  if (group && !group.open) {
    group.open = true;
    record.scrollIntoView({block: "start"});
  }
}
window.addEventListener("hashchange", revealLinkedRecord);
revealLinkedRecord();
const translations = Array.from(document.querySelectorAll("[data-zh]"), element => ({
  element,
  english: element.innerHTML
}));
const media = window.riderMedia;
let photo;
let video;

function showMedia(id, element) {
  const slot = document.getElementById(id);
  element.addEventListener("error", () => {
    element.remove();
    slot.classList.remove("loaded");
  });
  slot.append(element);
  slot.classList.add("loaded");
}

if (media.round.src) {
  video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  if (media.round.poster) video.poster = media.round.poster;
  for (const [code, label, src] of [
    ["en", "English", media.round.captionsEn], ["zh", "中文", media.round.captionsZh]
  ]) {
    if (!src) continue;
    const track = document.createElement("track");
    Object.assign(track, { kind: "captions", srclang: code, label, src });
    video.append(track);
  }
  showMedia("round", video);
  video.src = media.round.src;
}
if (media.training.src) {
  photo = document.createElement("img");
  photo.loading = "lazy";
  showMedia("training", photo);
  photo.src = media.training.src;
}

function setLanguage(code) {
  const chinese = code === "zh";
  document.documentElement.lang = chinese ? "zh-Hans" : "en";
  document.title = chinese ? "苏若水 · 骑手作品集" : "Sophia Su · Equestrian Portfolio";
  document.querySelector("nav").ariaLabel = chinese ? "网页章节" : "Sections";
  for (const { element, english } of translations) {
    if (chinese) element.textContent = element.dataset.zh;
    else element.innerHTML = english;
  }
  languageButton.textContent = chinese ? "EN" : "中文";
  languageButton.ariaLabel = chinese ? "Switch to English" : "切换为中文";
  if (photo) photo.alt = chinese ? media.training.altZh || "骑手训练照片" : media.training.altEn || "Riding practice";
  if (video) video.ariaLabel = chinese ? "苏若水与 INFERNO 的障碍赛视频" : "Sophia and INFERNO in the jumping arena";
}
let initialLanguage = "en";
try { initialLanguage = localStorage.getItem("sophia-portfolio-language") || "en"; } catch {}
setLanguage(initialLanguage);
languageButton.addEventListener("click", () => {
  const next = document.documentElement.lang === "en" ? "zh" : "en";
  setLanguage(next);
  try { localStorage.setItem("sophia-portfolio-language", next); } catch {}
});
