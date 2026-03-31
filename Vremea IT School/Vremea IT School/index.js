const currentCityTag = document.querySelector(".current-city");
const scrollToTopButton = document.querySelector(".scroll-to-top");

let currentCity = localStorage.getItem("city");
const currentYear = document.querySelector(".year");
// daca nu avem oras salvat in localStorage, salvam orasul default, adica Bucuresti

if (!currentCity) {
  localStorage.setItem("city", "București");
  currentCity = "București";
}

currentCityTag.innerHTML = currentCity;
displayCurrentWeather(currentCity);
displayWeatherForecast(currentCity);

const year = new Date().getFullYear();
currentYear.innerHTML = `${year}`;

scrollToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document.addEventListener("scroll", function () {
  if (window.scrollY > window.innerHeight / 2) {
    scrollToTopButton.style.visibility = "visible";
  } else {
    scrollToTopButton.style.visibility = "hidden";
  }
});
