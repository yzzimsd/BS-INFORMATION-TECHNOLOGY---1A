
/* CINEMATIC INTRO */

const introScreen = document.getElementById("introScreen");
const loadingBar = document.getElementById("loadingBar");
const loadingPercent = document.getElementById("loadingPercent");
const loadingNote = document.getElementById("loadingNote");
const loadingArea = document.getElementById("loadingArea");
const introQuestion = document.getElementById("introQuestion");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let progress = 0;

const loadingTimer = setInterval(() => {
  progress += Math.floor(Math.random() * 5) + 2;

  if (progress >= 100) {
    progress = 100;
    clearInterval(loadingTimer);

    loadingNote.textContent = "System ready.";

    setTimeout(() => {
      loadingArea.classList.add("hidden");
      introQuestion.classList.remove("hidden");
    }, 500);
  }

  loadingBar.style.width = progress + "%";
  loadingPercent.textContent = progress + "%";

  if (progress >= 30 && progress < 65) {
    loadingNote.textContent = "Loading class portal...";
  } else if (progress >= 65 && progress < 100) {
    loadingNote.textContent = "Preparing your experience...";
  }
}, 100);

yesBtn.addEventListener("click", () => {
  introScreen.classList.add("exit-intro");

  setTimeout(() => {
    introScreen.style.display = "none";
  }, 850);
});

noBtn.addEventListener("click", () => {
  window.history.back();
});


/* NSTP GOOGLE DRIVE FOLDER */

const openNstp = document.getElementById("openNstp");
const closeNstp = document.getElementById("closeNstp");
const nstpViewer = document.getElementById("nstpViewer");
const nstpFrame = document.getElementById("nstpFrame");
const driveLoading = document.getElementById("driveLoading");
const viewUploads = document.getElementById("viewUploads");

openNstp.addEventListener("click", () => {
  nstpViewer.classList.remove("hidden");

  if (!nstpFrame.src || nstpFrame.src === window.location.href) {
    driveLoading.classList.remove("hidden");
    nstpFrame.src = nstpFrame.dataset.src;
  }

  nstpViewer.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

nstpFrame.addEventListener("load", () => {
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
