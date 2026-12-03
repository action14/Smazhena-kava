/* Смажена кава — слоган у головному блоці друкується при вході на сторінку (Typed.js, CDN).
   Текст друкується один раз і лишається на екрані: без циклу й без стирання. */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const staticText = document.getElementById("slogan-static");
  const target = document.getElementById("slogan-typed");
  if (!staticText || !target || typeof Typed === "undefined") return; // без бібліотеки лишається звичайний заголовок

  // Якщо користувач просив менше анімацій, слоган просто показується одразу.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Повний текст ховаємо візуально (opacity), але він лишається в потоці й у дереві доступності:
  // заголовок не стрибає під час друку, а скрінрідер читає слоган одразу цілим.
  staticText.classList.add("opacity-0");

  new Typed("#slogan-typed", {
    strings: [staticText.textContent.trim()],
    typeSpeed: 70, // мс на символ
    startDelay: 400, // коротка пауза після завантаження
    loop: false, // друкуємо один раз
    showCursor: true,
    cursorChar: "|",
    onComplete: (self) => {
      // Текст залишається; за 1,5 с прибираємо курсор, що блимає.
      setTimeout(() => self.cursor && self.cursor.remove(), 1500);
    },
  });
});
