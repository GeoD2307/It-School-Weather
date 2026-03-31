// declararea functiei pt afisarea predictiei pe 5 zile

function displayWeatherForecast(city) {
  const forecastEndpoint = getForecastEndpoint(city);

  // inainte de a face cerere catre datele noi trebuie sa le stergem pe cele vechi
  let weatherForecastContainer = document.querySelector(".weather-forecast");
  weatherForecastContainer.innerHTML = "";

  fetch(forecastEndpoint)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      //din datele venite ne intereseaza doar list
      const { list } = data;

      // avem nevoie de un obiect in care sa grupam predictiile

      const daysMap = {};

      //iteram prin cele 40 de predictii primite de la server
      list.forEach((element) => {
        const { dt } = element;
        //getDayTheOfWeek este creat de noi in /utils
        const day = getDayOfTheWeek(dt);
        // daca deja avem ziua saptamanii in obiect, ii adaugam o noua predictie
        if (daysMap[day]) {
          daysMap[day].push(element);
        } else {
          daysMap[day] = [element];
        }
      });

      //parcurgem cu for in in OBIECTUL daysMap,cheile sunt zilele saptamanii pt care avem predictii
      for (key in daysMap) {
        //afisam ziua saptamanii pe ecran
        weatherForecastContainer.innerHTML += `<h3 class="text-primary">${key}</h3>`;
        //pt fiecare zi a saptamanii, extragem predictiile asociate si iteram prin ele
        let days = daysMap[key];
        days.forEach((element) => {
          //pt fiecare predictie extragem datele de interes
          const { dt, main, weather } = element;

          const hour = getHour(dt);
          const temperature = Math.round(main.temp);
          const realFeel = Math.round(main.feels_like);
          const weatherDescription = weather[0].description;
          const weatherIcon = getWeatherIcon(weather[0].icon);

          weatherForecastContainer.innerHTML += `
          <div class="weather-forecast-box w-100 d-flex justify-content-between align-items-center border rounded p-3 mb-3">
          <div>${hour}</div>
          <div><img src="${weatherIcon}" alt=""></div>
          <div class="fs-3"><strong>${temperature}</strong></div>

          <div>${weatherDescription}</div>
          <div> Real feel: <strong class="real-feel">${realFeel}</strong></div>
          </div>`;
        });
      }
    });
}
