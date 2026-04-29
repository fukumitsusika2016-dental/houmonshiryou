const PASSWORD = "bellesante2026";

const login = document.getElementById("login");
const app = document.getElementById("app");
const passwordInput = document.getElementById("passwordInput");
const loginBtn = document.getElementById("loginBtn");
const loginError = document.getElementById("loginError");

const grid = document.getElementById("photoGrid");
const input = document.getElementById("photoInput");
const visitDate = document.getElementById("visitDate");
const visitDateText = document.getElementById("visitDateText");

let photos = [];

function openApp() {
  login.classList.add("hidden");
  app.classList.remove("hidden");
}

loginBtn.addEventListener("click", function () {
  if (passwordInput.value === PASSWORD) {
    sessionStorage.setItem("dentalLogin", "ok");
    openApp();
  } else {
    loginError.textContent = "パスワードが違います";
  }
});

passwordInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    loginBtn.click();
  }
});

if (sessionStorage.getItem("dentalLogin") === "ok") {
  openApp();
}

const today = new Date().toISOString().slice(0, 10);
if (visitDate) visitDate.value = today;
if (visitDateText) visitDateText.textContent = today;

if (input) {
  input.addEventListener("change", function (e) {
    const files = Array.from(e.target.files).slice(0, 4);
    photos = [];

    files.forEach((file) => {
      const reader = new FileReader();

      reader.onload = function (event) {
        photos.push({
          src: event.target.result,
          brightness: 1
        });
        renderPhotos();
      };

      reader.readAsDataURL(file);
    });

    input.value = "";
  });
}

function renderPhotos() {
  if (!grid) return;
  grid.innerHTML = "";

  photos.forEach((photo, index) => {
    const box = document.createElement("div");
    box.className = "photo-box";

    const img = document.createElement("img");
    img.src = photo.src;
    img.style.filter = `brightness(${photo.brightness})`;

    const range = document.createElement("input");
    range.type = "range";
    range.min = "0.6";
    range.max = "1.6";
    range.step = "0.1";
    range.value = photo.brightness;
    range.setAttribute("aria-label", "写真の明るさ調整");

    range.addEventListener("input", function () {
      photos[index].brightness = this.value;
      img.style.filter = `brightness(${this.value})`;
    });

    box.appendChild(img);
    box.appendChild(range);
    grid.appendChild(box);
  });
}

if (visitDate && visitDateText) {
  visitDate.addEventListener("change", function () {
    visitDateText.textContent = visitDate.value;
  });
}

document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", function () {
    const treatmentPlan = document.getElementById("treatmentPlan");
    if (!treatmentPlan) return;

    treatmentPlan.value += (treatmentPlan.value ? "\n" : "") + this.dataset.plan;
  });
});
