   document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".ig-story").forEach(function (story) {
    const track = story.querySelector(".ig-track");
    const slides = story.querySelectorAll(".ig-slide");
    const head = story.querySelector(".ig-head");
    if (!track || !slides.length) return;

    let current = 0;

    // Création du conteneur supérieur (barres + avatar/pseudo) par-dessus l'image
    const topWrap = document.createElement("div");
    topWrap.className = "ig-top";

    const barsWrap = document.createElement("div");
    barsWrap.className = "ig-bars";
    const bars = [];

    slides.forEach(function (_, i) {
      const bar = document.createElement("span");
      bar.addEventListener("click", function () { show(i); });
      barsWrap.appendChild(bar);
      bars.push(bar);
    });

    topWrap.appendChild(barsWrap);
    if (head) topWrap.appendChild(head);
    story.prepend(topWrap);

    // Création des boutons Précédent / Suivant
    if (slides.length > 1) {
      const prev = document.createElement("button");
      prev.type = "button";
      prev.className = "ig-nav ig-prev";
      prev.innerHTML = "&#8249;";
      prev.addEventListener("click", function () {
        show((current - 1 + slides.length) % slides.length);
      });

      const next = document.createElement("button");
      next.type = "button";
      next.className = "ig-nav ig-next";
      next.innerHTML = "&#8250;";
      next.addEventListener("click", function () {
        show((current + 1) % slides.length);
      });

      story.appendChild(prev);
      story.appendChild(next);
    }

    function show(index) {
      current = index;
      track.style.transform = "translateX(-" + (current * 100) + "%)";

      bars.forEach(function (bar, i) {
        bar.classList.toggle("done", i <= current);
      });
    }

    show(0);
  });
});
