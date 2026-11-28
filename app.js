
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


/* FILE MANAGER */

const addButton = document.getElementById("addButton");
const addMenu = document.getElementById("addMenu");
const createFolder = document.getElementById("createFolder");
const uploadFile = document.getElementById("uploadFile");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");
const fileCount = document.getElementById("fileCount");
const searchBtn = document.getElementById("searchBtn");

let folders = JSON.parse(localStorage.getItem("bsit1a_folders")) || [];
let currentFolder = null;

function saveFolders() {
  const folderData = folders.map(folder => ({
    id: folder.id,
    name: folder.name
  }));

  localStorage.setItem("bsit1a_folders", JSON.stringify(folderData));
}

addButton.addEventListener("click", () => {
  addMenu.classList.toggle("hidden");
});

createFolder.addEventListener("click", () => {
  const name = prompt("Enter folder name:");

  if (!name || !name.trim()) return;

  folders.push({
    id: Date.now(),
    name: name.trim(),
    files: []
  });

  saveFolders();
  addMenu.classList.add("hidden");
  renderFiles();
});

uploadFile.addEventListener("click", () => {
  if (currentFolder === null) {
    alert("Please open a folder before uploading files.");
    addMenu.classList.add("hidden");
    return;
  }

  fileInput.click();
  addMenu.classList.add("hidden");
});

fileInput.addEventListener("change", () => {
  const selectedFiles = Array.from(fileInput.files);

  if (!selectedFiles.length) return;

  selectedFiles.forEach(file => {
    const url = URL.createObjectURL(file);

    currentFolder.files.push({
      name: file.name,
      url: url,
      size: file.size
    });
  });

  fileInput.value = "";
  renderFiles();
});

function renderFiles() {
  fileList.innerHTML = "";

  if (currentFolder === null) {
    fileCount.textContent = folders.length + " folders";

    folders.forEach(folder => {
      if (!folder.files) folder.files = [];

      const card = document.createElement("div");
      card.className = "file-card";

      card.innerHTML = `
        <div class="file-icon">📁</div>
        <div class="file-name"></div>
        <small>${folder.files.length} files</small>
      `;

      card.querySelector(".file-name").textContent = folder.name;

      card.addEventListener("click", () => {
        currentFolder = folder;
        renderFiles();
      });

      fileList.appendChild(card);
    });

    if (!folders.length) {
      fileList.innerHTML =
        '<p class="empty">No folders yet. Tap + to create one.</p>';
    }

  } else {
    fileCount.textContent = currentFolder.files.length + " files";

    const back = document.createElement("button");
    back.className = "back-button";
    back.textContent = "← Back to folders";

    back.onclick = () => {
      currentFolder = null;
      renderFiles();
    };

    fileList.appendChild(back);

    currentFolder.files.forEach(file => {
      const card = document.createElement("div");
      card.className = "file-card";

      const icon = file.name.toLowerCase().endsWith(".pdf")
        ? "📕"
        : "📄";

      card.innerHTML = `
        <div class="file-icon">${icon}</div>
        <div class="file-name"></div>
        <a class="download-link">Download</a>
      `;

      card.querySelector(".file-name").textContent = file.name;

      const link = card.querySelector(".download-link");
      link.href = file.url;
      link.download = file.name;

      fileList.appendChild(card);
    });
  }
}


/* SEARCH */

searchBtn.addEventListener("click", () => {
  const query = prompt("Search folder or file:");

  if (!query) return;

  const results = [];

  folders.forEach(folder => {
    if (folder.name.toLowerCase().includes(query.toLowerCase())) {
      results.push("📁 " + folder.name);
    }

    (folder.files || []).forEach(file => {
      if (file.name.toLowerCase().includes(query.toLowerCase())) {
        results.push("📄 " + file.name + " (" + folder.name + ")");
      }
    });
  });

  alert(results.length ? results.join("\n") : "No results found.");
});


/* GOOGLE DRIVE VIEWER */

const openDrive = document.getElementById("openDrive");
const closeDrive = document.getElementById("closeDrive");
const driveViewer = document.getElementById("driveViewer");

openDrive.addEventListener("click", () => {
  driveViewer.classList.remove("hidden");
  openDrive.classList.add("hidden");
});

closeDrive.addEventListener("click", () => {
  driveViewer.classList.add("hidden");
  openDrive.classList.remove("hidden");
});


renderFiles();
