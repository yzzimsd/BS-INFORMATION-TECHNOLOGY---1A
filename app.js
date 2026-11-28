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
  localStorage.setItem("bsit1a_folders", JSON.stringify(folders));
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
  fileInput.click();
  addMenu.classList.add("hidden");
});

fileInput.addEventListener("change", () => {
  const selectedFiles = Array.from(fileInput.files);

  if (!selectedFiles.length) return;

  if (currentFolder === null) {
    alert("Please open a folder before adding documents.");
    fileInput.value = "";
    return;
  }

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

searchBtn.addEventListener("click", () => {
  const query = prompt("Search folder or file:");

  if (!query) return;

  const results = [];

  folders.forEach(folder => {
    if (folder.name.toLowerCase().includes(query.toLowerCase())) {
      results.push("📁 " + folder.name);
    }

    folder.files.forEach(file => {
      if (file.name.toLowerCase().includes(query.toLowerCase())) {
        results.push("📄 " + file.name + " (" + folder.name + ")");
      }
    });
  });

  alert(results.length ? results.join("\n") : "No results found.");
});

renderFiles();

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

const introScreen = document.getElementById("introScreen");
const introYes = document.getElementById("yesBtn");
const introNo = document.getElementById("noBtn");

introYes.addEventListener("click", () => {
  introScreen.classList.add("exit-intro");

  setTimeout(() => {
    introScreen.style.display = "none";
  }, 700);
});

introNo.addEventListener("click", () => {
  window.history.back();
});