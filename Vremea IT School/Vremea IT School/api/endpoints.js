//API keyurile nu trebuie stocate in format text, nu e sigur

const API_KEY = "1f8d51a3f3bcb96bbe023b2540ec1f39";

// construim linkurile serverelor de la care vom primi date

function getCurrentWeatherEndpoint(city) {
  //lang=ro => rezultate vin in romana
  //units= metric => unitate de masura in celsius
  return `https://api.openweathermap.org/data/2.5/weather?q=${city}&lang=ro&units=metric&appid=${API_KEY}`;
}

function getForecastEndpoint(city) {
  return `https://api.openweathermap.org/data/2.5/forecast?q=${city}&lang=ro&units=metric&appid=${API_KEY}`;
}
