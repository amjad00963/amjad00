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
  screens[name].classList.add("active");
}

// 1. سحب أو نقر الشريط الذهبي لفتح الهدية
const ribbon = document.getElementById("ribbon");
let startY = null;
let isDragging = false;

function openGift() {
  ribbon.classList.add("opened");
  setTimeout(() => goToScreen("garden"), 450);
}

ribbon.addEventListener("pointerdown", (e) => {
  startY = e.clientY;
  isDragging = true;
  ribbon.setPointerCapture(e.pointerId);
});

ribbon.addEventListener("pointermove", (e) => {
  if (!isDragging || startY === null) return;
  const deltaY = Math.max(0, e.clientY - startY);
  ribbon.style.transform = translateY(${deltaY}px);
  if (deltaY > 110) {
    isDragging = false;
    openGift();
  }
});

ribbon.addEventListener("pointerup", (e) => {
  if (!isDragging) return;
  isDragging = false;
  const deltaY = Math.max(0, e.clientY - startY);
  if (deltaY < 10) {
    // في حال نقر المستخدم نقرة سريعة بدلاً من السحب
    openGift();
  } else {
    ribbon.style.transform = "";
  }
});

// 2. بستان الامتنان
const flowerCards = document.querySelectorAll(".flower-card");
const openedCountEl = document.getElementById("opened-count");
const msgBox = document.getElementById("flower-message-box");
const toMeterBtn = document.getElementById("to-meter-btn");
let openedCount = 0;

flowerCards.forEach((card) => {
  card.addEventListener("click", () => {
    msgBox.textContent = card.dataset.msg;
    msgBox.classList.remove("hidden");

    if (!card.classList.contains("opened")) {
      card.classList.add("opened");
      openedCount++;
      openedCountEl.textContent = openedCount;
      if (openedCount === flowerCards.length) {
        toMeterBtn.classList.remove("hidden");
      }
    }
  });
});

toMeterBtn.addEventListener("click", () => goToScreen("meter"));

// 3. مقياس المحبة
const slider = document.getElementById("love-slider");
const meterValue = document.getElementById("meter-value");
const meterComment = document.getElementById("meter-comment");
const toLetterBtn = document.getElementById("to-letter-btn");

slider.addEventListener("input", () => {
  const val = Number(slider.value);
  meterValue.textContent = ${val}%;

  if (val < 30) {
    meterComment.textContent = "لا، ظلمتني! المحبة أكبر من ذلك بكثير.";
  } else if (val < 70) {
    meterComment.textContent = "قريب... لكن ما زالت في القلب مساحة أكبر.";
  } else if (val < 100) {
    meterComment.textContent = "ممتاز، اقتربت جداً من الحقيقة!";
  } else {
    meterComment.textContent = "100% — وأكثر مما تتسع له الأرقام ❤️";
  }
});

toLetterBtn.addEventListener("click", () => goToScreen("letter"));

// 4. الرسالة الشخصية
const revealBtn = document.getElementById("reveal-letter-btn");
const letterPaper = document.getElementById("letter-paper");
const toFinaleBtn = document.getElementById("to-finale-btn");

revealBtn.addEventListener("click", () => {
  revealBtn.classList.add("hidden");
  letterPaper.classList.remove("hidden");
  toFinaleBtn.classList.remove("hidden");
});

toFinaleBtn.addEventListener("click", () => goToScreen("finale"));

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

nextDuaBtn.addEventListener("click", () => {
  duaIndex = (duaIndex + 1) % duas.length;
  duaText.textContent = duas[duaIndex];
});const audio = document.getElementById("bg-audio");
const audioBtn = document.getElementById("audio-toggle-btn");
const audioStatus = document.getElementById("audio-status");

audioBtn.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      audioBtn.textContent = "⏸ إيقاف مؤقت";
      audioStatus.textContent = "يعمل الآن...";
    } catch {
      audioStatus.textContent = "ضع ملف nasheed.mp3 بجانب الملفات لتشغيل الصوت.";
    }
  } else {
    audio.pause();
    audioBtn.textContent = "▶ تشغيل الأنشودة";
    audioStatus.textContent = "متوقف مؤقتاً";
  }
});

// إعادة فتح الهدية
document.getElementById("restart-btn").addEventListener("click", () => {
  ribbon.classList.remove("opened");
  ribbon.style.transform = "";
  goToScreen("gift");
});