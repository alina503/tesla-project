const topBar = document.querySelector("#top-bar");
const exteriorColorSection = document.querySelector("#exterior-buttons");
const interiorColorSection = document.querySelector("#interior-buttons");
const exteriorImage = document.querySelector("#exterior-image");
const interiorImage = document.querySelector("#interior-image");

// handel top bar on scroll

const handleScroll = () => {
  const atTop = window.scrollY === 0;
  topBar.classList.toggle("visible-bar", atTop);
  topBar.classList.toggle("hidden-bar", !atTop);
};

// img mapping

const exteriorImages = {
  stealthGrey: "./images/model-y-stealth-grey-performance.jpg",
  pearlWhite: "./images/images/model-y-pearl-white.jpg",
  blueMetallic: "./images/model-y-deep-blue-metallic.jpg",
  solidBlack: "./images/model-y-solid-black.jpg",
  ultraRed: "./images/images/model-y-ultra-red.jpg",
  quicksilver: "./images/model-y-quicksilver.jpg",
};

const interiorImages = {
  dark: "./images/model-y-dark.jpg",
  light: "./images/model-y-light.jpg",
};

// handle color selection
const handleColorButtonClick = (event) => {
  exteriorImage.src = exteriorImages[event.target.getAttribute("data-color")];
};

// event listeners
window.addEventListener("scroll", () => requestAnimationFrame(handleScroll));

exteriorColorSection.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", handleColorButtonClick);
});
