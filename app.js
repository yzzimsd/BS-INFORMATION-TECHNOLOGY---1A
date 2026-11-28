/* =================================
   CINEMATIC INTRO
================================= */

const introScreen = document.getElementById("introScreen");
const loadingBar = document.getElementById("loadingBar");
const loadingPercent = document.getElementById("loadingPercent");
const loadingNote = document.getElementById("loadingNote");
const introQuestion = document.getElementById("introQuestion");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mainWebsite = document.getElementById("mainWebsite");

let progress = 0;

const loadingMessages = [
  "PREPARING CLASS PORTAL",
  "CONNECTING TO CLASSROOM",
  "LOADING RESOURCES",
  "CHECKING ACCESS",
  "SYSTEM READY"
];

const introInterval = setInterval(() => {
  progress += Math.floor(Math.random() * 4) + 1;

  if (progress >= 100) {
    progress = 100;
    clearInterval(introInterval);

    loadingNote.textContent = "SYSTEM READY";
    introQuestion.classList.add("show");
  } else {
    const messageIndex = Math.min(
      Math.floor(progress / 25),
      loadingMessages.length - 1
    );

    loadingNote.textContent = loadingMessages[messageIndex];
  }

  loadingBar.style.width = progress + "%";
  loadingPercent.textContent = progress + "%";

}, 100);

yesBtn.addEventListener("click", () => {
  introScreen.classList.add("hide");

  setTimeout(() => {
    introScreen.style.display = "none";
    mainWebsite.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 900);
});

noBtn.addEventListener("click", () => {
  window.history.back();
});


/* =================================
   NSTP GOOGLE DRIVE FOLDER
================================= */

const openNstp = document.getElementById("openNstp");
const closeNstp = document.getElementById("closeNstp");
const nstpViewer = document.getElementById("nstpViewer");
const nstpFrame = document.getElementById("nstpFrame");
const driveLoading = document.getElementById("driveLoading");
const viewUploads = document.getElementById("viewUploads");

let nstpLoaded = false;

openNstp.addEventListener("click", () => {
  nstpViewer.classList.remove("hidden");

  if (!nstpLoaded) {
    driveLoading.classList.remove("hidden");
    nstpFrame.src = nstpFrame.dataset.src;
  }

  nstpViewer.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

nstpFrame.addEventListener("load", () => {
  nstpLoaded = true;
  driveLoading.classList.add("hidden");
});

closeNstp.addEventListener("click", () => {
  nstpViewer.classList.add("hidden");

  openNstp.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

viewUploads.addEventListener("click", () => {
  openNstp.click();
});


/* CINEMATIC INTRO */

const introScreen = document.getElementById("introScreen");
const loadingBar = document.getElementById("loadingBar");
const loadingPercent = document.getElementById("loadingPercent");
const loadingNote = document.getElementById("loadingNote");
const introQuestion = document.getElementById("introQuestion");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mainWebsite = document.getElementById("mainWebsite");

let progress = 0;

const loadingInterval = setInterval(() => {
  progress += Math.floor(Math.random() * 5) + 1;

  if (progress >= 100) {
    progress = 100;
    clearInterval(loadingInterval);

    loadingNote.textContent = "System ready.";

    setTimeout(() => {
      introQuestion.classList.add("show");
    }, 500);

  } else if (progress >= 70) {
    loadingNote.textContent = "Preparing your experience...";
  } else {
    loadingNote.textContent = "Loading class portal...";
  }

  loadingBar.style.width = progress + "%";
  loadingPercent.textContent = progress + "%";

}, 100);

yesBtn.addEventListener("click", () => {
  introScreen.classList.add("exit-intro");

  setTimeout(() => {
    introScreen.style.display = "none";
    mainWebsite.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 850);
});

noBtn.addEventListener("click", () => {
  window.history.back();
});

