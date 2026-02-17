const key = "4e6834ca28ff6ec8212ae50aa1282350";

const search = document.querySelector(".search");
const input = document.querySelector("input");
const weather = document.querySelector(".weather");

search.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim("");

  getData(
    `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${key}&units=metric`,
  );
  input.value = "";
});

const getData = async (api) => {
  let req = await fetch(api);
  const data = await req.json();
  writeData(data);
};

const writeData = (info) => {

      if (!info.weather) {
    alert("Shahar yoki davlat nomi xato kiritildi!! Iltimos qaytadan kiriting");
    return;
  }

  weather.innerHTML = `
        <img src=${writeImg(info?.weather[0].main)} alt="" />
        <h1 class="temp">${Math.floor(info?.main?.temp)}°C</h1>
        <h2 class="city">${info?.name}</h2>
        <div class="details">
          <div class="col">
            <img src="./images/humidity.png" alt="" />
            <div>
              <p class="humidity">${info.main.humidity}%</p>
              <p>humidity</p>
            </div>
          </div>
          <div class="col">
            <img src="./images/wind.png" alt="" />
            <div>
              <p class="wind">${Math.floor(info.wind.speed * 3.6)} km/h</p>
              <p>wind speed</p>
            </div>
          </div>
        </div>
      `;
  console.log(info);
};

const writeImg = (info) => {
  if ("Rain" == info) {
    return "./images/rain.png";
  } else if (info == "Clouds") {
    return "./images/clouds.png";
  } else if (info === "Clear") {
    return "./images/clear.png";
  } else if (info === "Drizzle") {
    return "./images/drizzle.png";
  } else if (info === "Snow") {
    return "./images/snow.png";
  }
};
