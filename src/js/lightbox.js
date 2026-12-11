/* Pages lanterne et archipel */

document.addEventListener("DOMContentLoaded", () => {
  const photos = Array.from(
    document.querySelectorAll(".fiche-visuel img, .grille-galerie img")
  );
  if (!photos.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Aperçu agrandi de la photo");
  lightbox.hidden = true;

  lightbox.innerHTML = `
    <div class="lightbox__contenu">
      <button type="button" class="lightbox__fermer" aria-label="Fermer l’aperçu">Fermer</button>
      <div class="lightbox__media">
        <button type="button" class="lightbox__precedent" aria-label="Photo précédente">Précédente</button>
        <figure class="lightbox__figure">
          <img class="lightbox__image" src="" alt="">
          <figcaption class="lightbox__legende" hidden></figcaption>
        </figure>
        <button type="button" class="lightbox__suivant" aria-label="Photo suivante">Suivante</button>
      </div>
    </div>
  `;

  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector(".lightbox__image");
  const legendeEl = lightbox.querySelector(".lightbox__legende");
  const btnFermer = lightbox.querySelector(".lightbox__fermer");
  const btnPrev = lightbox.querySelector(".lightbox__precedent");
  const btnNext = lightbox.querySelector(".lightbox__suivant");

  let indexActuel = 0;
  let declencheur = null;

  function recupererLegende(img) {
    const figure = img.closest("figure");
    const figcap = figure ? figure.querySelector("figcaption") : null;
    if (figcap && figcap.textContent.trim()) {
      return figcap.textContent.trim();
    }
    return img.dataset.legende || "";
  }

  function afficherPhoto(index) {
    indexActuel = (index + photos.length) % photos.length;
    const sourceImg = photos[indexActuel];

    imgEl.src = sourceImg.currentSrc || sourceImg.src;
    imgEl.alt = sourceImg.alt || "";

    const texteLegende = recupererLegende(sourceImg);
    if (texteLegende) {
      legendeEl.textContent = texteLegende;
      legendeEl.hidden = false;
    } else {
      legendeEl.textContent = "";
      legendeEl.hidden = true;
    }
  }

  function ouvrir(index, elementDeclencheur) {
    declencheur = elementDeclencheur;
    afficherPhoto(index);
    lightbox.hidden = false;
    btnFermer.focus();
  }

  function fermer() {
    lightbox.hidden = true;
    imgEl.src = "";
    if (declencheur) {
      declencheur.focus();
      declencheur = null;
    }
  }

  photos.forEach((img, index) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => ouvrir(index, img));
  });

  btnFermer.addEventListener("click", fermer);
  btnPrev.addEventListener("click", () => afficherPhoto(indexActuel - 1));
  btnNext.addEventListener("click", () => afficherPhoto(indexActuel + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) fermer();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") fermer();
    if (event.key === "ArrowLeft") afficherPhoto(indexActuel - 1);
    if (event.key === "ArrowRight") afficherPhoto(indexActuel + 1);
  });
});