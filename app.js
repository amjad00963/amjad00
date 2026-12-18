// التنقل بين الشاشات
const screens = {
  gift: document.getElementById("screen-gift"),
  garden: document.getElementById("screen-garden"),
  meter: document.getElementById("screen-meter"),
  letter: document.getElementById("screen-letter"),
  finale: document.getElementById("screen-finale"),
};

function goToScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  if (screens[name]) {
    screens[name].classList.add("active");
  }
}

// 1. سحب أو نقر الشريط الذهبي لفتح الهدية
const ribbon = document.getElementById("ribbon");
let startY = 0;
let dragging = false;
let opened = false;
let openTimer = null;

function openGift() {
  if (opened || !ribbon) return;
  opened = true;
  dragging = false;
  ribbon.style.pointerEvents = "none";
  ribbon.style.transition = "transform 0.35s ease, opacity 0.4s ease";
  ribbon.classList.add("opened");
  ribbon.style.transform = "";

  clearTimeout(openTimer);
  openTimer = setTimeout(() => {
    goToScreen("garden");
  }, 450);
}

if (ribbon) {
  // نقر مباشر (ماوس ولمس)
  ribbon.addEventListener("click", () => {
    openGift();
  });

  // سحب للأسفل بدون حجب النقر
  ribbon.addEventListener("pointerdown", (e) => {
    if (opened) return;
    dragging = true;
    startY = e.clientY;
    ribbon.style.transition = "none";
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging || opened) return;
    const deltaY = Math.max(0, e.clientY - startY);
    if (deltaY > 6) {
      ribbon.style.transform = translateY(${deltaY}px);
    }
    if (deltaY > 80) {
      openGift();
    }
  });

  window.addEventListener("pointerup", () => {
    if (!dragging || opened) return;
    dragging = false;
    ribbon.style.transition = "";
    ribbon.style.transform = "";
  });

  window.addEventListener("pointercancel", () => {
    if (!dragging || opened) return;
    dragging = false;
    ribbon.style.transition = "";
    ribbon.style.transform = "";
  });
}

// 2. بستان الامتنان
const flowerCards = document.querySelectorAll(".flower-card");
const openedCountEl = document.getElementById("opened-count");
const msgBox = document.getElementById("flower-message-box");
const toMeterBtn = document.getElementById("to-meter-btn");
let openedCount = 0;

flowerCards.forEach((card) => {
  card.addEventListener("click", () => {
    if (msgBox) {
      msgBox.textContent = card.dataset.msg || "";
      msgBox.classList.remove("hidden");
    }

    if (!card.classList.contains("opened")) {
      card.classList.add("opened");
      openedCount++;
      if (openedCountEl) openedCountEl.textContent = openedCount;
      if (openedCount === flowerCards.length && toMeterBtn) {
        toMeterBtn.classList.remove("hidden");
      }
    }
  });
});

if (toMeterBtn) {
  toMeterBtn.addEventListener("click", () => goToScreen("meter"));
}

// 3. مقياس المحبة
const slider = document.getElementById("love-slider");
const meterValue = document.getElementById("meter-value");
const meterComment = document.getElementById("meter-comment");
const toLetterBtn = document.getElementById("to-letter-btn");

function updateMeter() {
  if (!slider) return;
  const val = Number(slider.value);
  if (meterValue) meterValue.textContent = ${val}%;

  if (!meterComment) return;
  if (val < 30) {
    meterComment.textContent = "لا، ظلمتني! المحبة أكبر من ذلك بكثير.";
  } else if (val < 70) {
    meterComment.textContent = "قريب... لكن ما زالت في القلب مساحة أكبر.";
  } else if (val < 100) {
    meterComment.textContent = "ممتاز، اقتربت جداً من الحقيقة!";
  } else {
    meterComment.textContent = "100% — وأكثر مما تتسع له الأرقام ❤️";
  }
}

if (slider) {
  slider.addEventListener("input", updateMeter);
  updateMeter();
}

if (toLetterBtn) {
  toLetterBtn.addEventListener("click", () => goToScreen("letter"));
}

// 4. الرسالة الشخصية
const revealBtn = document.getElementById("reveal-letter-btn");
const letterPaper = document.getElementById("letter-paper");
const toFinaleBtn = document.getElementById("to-finale-btn");if (revealBtn) {
  revealBtn.addEventListener("click", () => {
    revealBtn.classList.add("hidden");
    if (letterPaper) letterPaper.classList.remove("hidden");
    if (toFinaleBtn) toFinaleBtn.classList.remove("hidden");
  });
}

if (toFinaleBtn) {
  toFinaleBtn.addEventListener("click", () => goToScreen("finale"));
}

// 5. المسك الختامي والأدعية + الصوت
const duas = [
  "اللهم ارزقه طمأنينة القلب، وسعة الرزق، ودوام العافية.",
  "اللهم اجعل أيامه القادمة أجمل مما مضى، وحقق له كل ما يتمنى.",
  "اللهم احفظه بحفظك، وبارك في عمره وعمله وأهله.",
  "اللهم أسعد قلبه سعادة لا تزول، ويسّر له كل أمر عسير.",
];
let duaIndex = 0;
const duaText = document.getElementById("dua-text");
const nextDuaBtn = document.getElementById("next-dua-btn");

if (nextDuaBtn && duaText) {
  nextDuaBtn.addEventListener("click", () => {
    duaIndex = (duaIndex + 1) % duas.length;
    duaText.textContent = duas[duaIndex];
  });
}

const audio = document.getElementById("bg-audio");
const audioBtn = document.getElementById("audio-toggle-btn");
const audioStatus = document.getElementById("audio-status");

if (audio && audioBtn) {
  audioBtn.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        audioBtn.textContent = "⏸ إيقاف مؤقت";
        if (audioStatus) audioStatus.textContent = "يعمل الآن...";
      } catch {
        if (audioStatus) {
          audioStatus.textContent = "ضع ملف nasheed.mp3 بجانب الملفات لتشغيل الصوت.";
        }
      }
    } else {
      audio.pause();
      audioBtn.textContent = "▶ تشغيل الأنشودة";
      if (audioStatus) audioStatus.textContent = "متوقف مؤقتاً";
    }
  });
}

// إعادة فتح الهدية وضبط الحالة
const restartBtn = document.getElementById("restart-btn");
if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    clearTimeout(openTimer);
    opened = false;
    dragging = false;

    if (ribbon) {
      ribbon.classList.remove("opened");
      ribbon.style.pointerEvents = "";
      ribbon.style.transition = "";
      ribbon.style.transform = "";
    }

    openedCount = 0;
    if (openedCountEl) openedCountEl.textContent = "0";
    flowerCards.forEach((card) => card.classList.remove("opened"));
    if (msgBox) {
      msgBox.textContent = "";
      msgBox.classList.add("hidden");
    }
    if (toMeterBtn) toMeterBtn.classList.add("hidden");

    if (slider) {
      slider.value = "50";
      updateMeter();
    }

    if (revealBtn) revealBtn.classList.remove("hidden");
    if (letterPaper) letterPaper.classList.add("hidden");
    if (toFinaleBtn) toFinaleBtn.classList.add("hidden");

    if (audio && !audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      if (audioBtn) audioBtn.textContent = "▶ تشغيل الأنشودة";
      if (audioStatus) audioStatus.textContent = "اضغط للاستماع";
    }

    goToScreen("gift");
  });
}
document.getElementById("ribbon")?.click();
