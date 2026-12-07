// غيّر كلمة السر من هنا قبل ما تبعت الموقع لخطيبتك
const SECRET_PASSWORD = "LOVE2026";

// إنشاء نفس الأيقونات المتحركة في الخلفية على كل صفحات الموقع
const floatingHearts = document.getElementById("floatingHearts");
if (floatingHearts) {
  const decorations = ["♡", "✦", "💗", "🌸", "✨"];
  for (let i = 0; i < 24; i++) {
    const item = document.createElement("span");
    item.className = "floating-item";
    item.textContent = decorations[i % decorations.length];
    item.style.left = Math.random() * 100 + "%";
    item.style.animationDuration = 9 + Math.random() * 13 + "s";
    item.style.animationDelay = -Math.random() * 18 + "s";
    item.style.fontSize = 13 + Math.random() * 17 + "px";
    floatingHearts.appendChild(item);
  }
}

// الانتقال مباشرة لصفحة الذكريات بعد كلمة السر الصحيحة
const passwordForm = document.getElementById("passwordForm");
if (passwordForm) {
  const passwordInput = document.getElementById("passwordInput");
  const errorMessage = document.getElementById("errorMessage");

  passwordForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (passwordInput.value === SECRET_PASSWORD) {
      errorMessage.textContent = "";
      window.location.href = "gift.html";
    } else {
      errorMessage.textContent = "كلمة السر مش مظبوطة، جربي تاني يا قمر 💗";
      passwordInput.classList.remove("shake");
      void passwordInput.offsetWidth;
      passwordInput.classList.add("shake");
      passwordInput.focus();
    }
  });
}
