
const savedTheme = localStorage.getItem("portfolio-theme");

document.body.classList.toggle("light-theme", savedTheme === "light");

window.addEventListener("storage", (event) => {
  if (event.key === "portfolio-theme") {
    document.body.classList.toggle(
      "light-theme",
      event.newValue === "light"
    );
  }
});

const images = document.querySelectorAll(
  ".destination-image img, .photo-gallery img"
);

const lightbox = document.createElement("div");
lightbox.className = "photo-lightbox";
lightbox.setAttribute("aria-hidden", "true");

lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="Close image viewer">
    &times;
  </button>
  <img class="lightbox-image" src="" alt="">
  <p class="lightbox-caption"></p>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const closeButton = lightbox.querySelector(".lightbox-close");

let previouslyFocusedElement = null;

function openLightbox(image) {
  previouslyFocusedElement = image;

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;

  const figure = image.closest("figure");
  const caption = figure?.querySelector("figcaption");

  lightboxCaption.textContent =
    caption?.textContent || image.alt || "Educational tour photograph";

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";

  previouslyFocusedElement?.focus();
}

images.forEach((image) => {
  image.style.cursor = "zoom-in";
  image.setAttribute("tabindex", "0");
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `View larger image: ${image.alt}`);

  image.addEventListener("click", () => {
    openLightbox(image);
  });

  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(image);
    }
  });
});

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("active")) {
    closeLightbox();
  }
});
