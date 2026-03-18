let currentCelsiusTemp = null;
let currentUnit = "celsius";

function formatDate(date) {
  let hours = date.getHours();
  if (hours < 10) {
    hours = `0${hours}`;
  }
  let minutes = date.getMinutes();
  if (minutes < 10) {
    minutes = `0${minutes}`;
  }
  let days = [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday",
    "Friday", "Saturday"
  ];
  return `${days[date.getDay()]} ${hours}:${minutes}`;
}

function displayForecast(response) {
  let forecastElement = document.querySelector("#forecast");
  forecastElement.innerHTML = "";
  let days = [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday",
    "Friday", "Saturday"
  ];
  // Take one reading per day (every 8th interval = ~24h apart)
  let dailyData = response.data.list.filter((item, index) => index % 8 === 7).slice(0, 4);
  dailyData.forEach(function (item) {
    let date = new Date(item.dt * 1000);
    let day = days[date.getDay()];
    let iconCode = item.weather[0].icon;
    let temp = Math.round(item.main.temp);
    forecastElement.innerHTML += `
      <div class="col-md-3">
        <div class="card">
          <div class="card-body">
            <p class="card-title">${day}</p>
            <p class="card-text">${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}</p>
            <img src="https://openweathermap.org/img/wn/${iconCode}.png" alt="${item.weather[0].description}">
            <h5>${temp}°C</h5>
          </div>
        </div>
      </div>
    `;
  });
}

function displayWeatherCondition(response) {
  document.querySelector("#city").innerHTML = response.data.name;
  document.querySelector("#date").innerHTML = formatDate(new Date());
  currentCelsiusTemp = Math.round(response.data.main.temp);
  currentUnit = "celsius";
  document.querySelector("#temperature").innerHTML = currentCelsiusTemp;
  document.querySelector("#humidity").innerHTML = response.data.main.humidity;
  document.querySelector("#wind").innerHTML = Math.round(response.data.wind.speed);
  document.querySelector("#description").innerHTML = response.data.weather[0].main;
  let iconCode = response.data.weather[0].icon;
  document.querySelector("#weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  document.querySelector("#weather-icon").alt = response.data.weather[0].description;
}

function searchCity(city) {
  let apiKey = "ba32795ca84f7facc5aa009f0f03a9bb";
  let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  axios.get(apiUrl).then(displayWeatherCondition);
  let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
  axios.get(forecastUrl).then(displayForecast);
}

function handleSubmit(event) {
  event.preventDefault();
  let city = document.querySelector("#city-input").value;
  searchCity(city);
}

function searchLocation(position) {
  let apiKey = "ba32795ca84f7facc5aa009f0f03a9bb";
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  let apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  axios.get(apiUrl).then(displayWeatherCondition);
  let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  axios.get(forecastUrl).then(displayForecast);
}

function getCurrentLocation(event) {
  event.preventDefault();
  navigator.geolocation.getCurrentPosition(searchLocation);
}

function convertToFahrenheit(event) {
  event.preventDefault();
  if (currentUnit === "celsius" && currentCelsiusTemp !== null) {
    let fahrenheit = Math.round(currentCelsiusTemp * 9 / 5 + 32);
    document.querySelector("#temperature").innerHTML = fahrenheit;
    currentUnit = "fahrenheit";
  }
}

function convertToCelsius(event) {
  event.preventDefault();
  if (currentUnit === "fahrenheit" && currentCelsiusTemp !== null) {
    document.querySelector("#temperature").innerHTML = currentCelsiusTemp;
    currentUnit = "celsius";
  }
}

let dateElement = document.querySelector("#date");
dateElement.innerHTML = formatDate(new Date());

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", handleSubmit);

let currentLocationButton = document.querySelector("#current-location-button");
currentLocationButton.addEventListener("click", getCurrentLocation);

let fahrenheitLink = document.querySelector("#fahrenheit-link");
fahrenheitLink.addEventListener("click", convertToFahrenheit);

let celsiusLink = document.querySelector("#celsius-link");
celsiusLink.addEventListener("click", convertToCelsius);
