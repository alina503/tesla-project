
const topBar = document.querySelector("#top-bar");
const exteriorColorSection = document.querySelector("#exterior-buttons");
const interiorColorSection = document.querySelector("#interior-buttons");
const exteriorImage = document.querySelector("#exterior-image");
const interiorImage = document.querySelector("#interior-image");
const wheelButtonSection = document.querySelector("#wheel-buttons");
const totalPriceElement = document.querySelector("#total-price");
const downPaymentElement = document.querySelector("#down-payment");
const monthlyPaymentElement = document.querySelector("#monthly-payment");
const accessoryCheckboxes = document.querySelectorAll(".accessory-form-checkbox");
const performanceBtn = document.querySelector("#performance-btn");

const basePrice = 52490;
let currentPrice = basePrice;

const pricing = {
  "Performance Wheels": 2500,
  "Performance Package": 5000,
  "Full Self-Driving": 8500,
  Accessories: {
    "Center Console Trays": 35,
    Sunshade: 105,
    "All-Weather Interior Liners": 225,
  },
};

const exteriorImages = {
  stealthGrey: "./images/model-y-stealth-grey.jpg",
  pearlWhite: "./images/model-y-pearl-white.jpg",
  blueMetallic: "./images/model-y-deep-blue-metallic.jpg",
  solidBlack: "./images/model-y-solid-black.jpg",
  ultraRed: "./images/model-y-ultra-red.jpg",
  quicksilver: "./images/model-y-quicksilver.jpg",
};

const interiorImages = {
  dark: "./images/model-y-interior-dark.jpg",
  light: "./images/model-y-interior-light.jpg",
};


let selectedColor = "stealthGrey";

const selectedOptions = {
  "Performance Wheels": false,
};

const handleScroll = () => {
  const atTop = window.scrollY === 0;
  topBar.classList.toggle("visible-bar", atTop);
  topBar.classList.toggle("hidden-bar", !atTop);
};

window.addEventListener("scroll", () =>
  requestAnimationFrame(handleScroll)
);


const updateExteriorImage = () => {
  const suffix = selectedOptions["Performance Wheels"] ? "-performance" : "";
  const baseImage = exteriorImages[selectedColor] || exteriorImages.stealthGrey;

  exteriorImage.src = baseImage.replace(".jpg", `${suffix}.jpg`);
};


const handleColorButtonClick = (event, isExterior) => {
  const container = isExterior ? exteriorColorSection : interiorColorSection;

  container.querySelectorAll("button").forEach((btn) =>
    btn.classList.remove("btn-selected")
  );

  const clicked = event.target.closest("button");
  clicked.classList.add("btn-selected");

  const colorKey = clicked.querySelector("img").dataset.color;

  if (isExterior) {
    selectedColor = colorKey;
    updateExteriorImage();
  } else {
    interiorImage.src = interiorImages[colorKey];
  }
};


const handleWheelButtonClick = (event) => {
  if (event.target.tagName !== "BUTTON") return;

  wheelButtonSection
    .querySelectorAll("button")
    .forEach((btn) => btn.classList.remove("bg-gray-700", "text-white"));

  event.target.classList.add("bg-gray-700", "text-white");

  selectedOptions["Performance Wheels"] =
    event.target.textContent.includes("Performance");

  updateExteriorImage();
  updateTotalPrice();
};

const handlePerformanceButtonClick = () => {
  const active = performanceBtn.classList.toggle("bg-gray-700");
  performanceBtn.classList.toggle("text-white", active);

  selectedOptions["Performance Package"] = active;

  updateTotalPrice();
};


const updateTotalPrice = () => {

  currentPrice =
    basePrice +
    Object.entries(selectedOptions)
      .filter(([_, selected]) => selected)
      .reduce((total, [option]) => total + (pricing[option] || 0), 0);

  accessoryCheckboxes.forEach((checkbox) => {
    if (!checkbox.checked) return;

    const label = checkbox.closest("label").querySelector("span").textContent.trim();
    currentPrice += pricing.Accessories[label] || 0;
  });

  totalPriceElement.textContent = `$${currentPrice.toLocaleString()}`;

  updatePaymentBreakdown();
};

const updatePaymentBreakdown = () => {
  const downPayment = currentPrice * 0.1;
  const loanAmount = currentPrice - downPayment;

  const rate = 0.03 / 12;
  const n = 60;

  const monthlyPayment =
    (loanAmount * (rate * Math.pow(1 + rate, n))) /
    (Math.pow(1 + rate, n) - 1);

  downPaymentElement.textContent = `$${downPayment.toLocaleString()}`;
  monthlyPaymentElement.textContent = `$${monthlyPayment.toFixed(2)}`;
};


exteriorColorSection
  .querySelectorAll("button")
  .forEach((btn) => btn.addEventListener("click", (e) =>
    handleColorButtonClick(e, true)
  ));

interiorColorSection
  .querySelectorAll("button")
  .forEach((btn) => btn.addEventListener("click", (e) =>
    handleColorButtonClick(e, false)
  ));

wheelButtonSection
  .querySelectorAll("button")
  .forEach((btn) => btn.addEventListener("click", handleWheelButtonClick));
  
performanceBtn.addEventListener("click", handlePerformanceButtonClick);