const apiKey = "3b032e192cf94b23d459231ec86bc49e"; // 👈 replace with your real key

async function getWeather() {

    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city");
        return;
    }

    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        if (weatherData.cod != 200) {
            alert(weatherData.message);
            return;
        }

        const forecastResponse = await fetch(forecastURL);
        const forecastData = await forecastResponse.json();

        document.getElementById("weatherBox").classList.remove("hidden");

        // Current weather
        document.getElementById("cityName").innerText = weatherData.name;
        document.getElementById("weatherType").innerText = weatherData.weather[0].main;
        document.getElementById("temperature").innerText = Math.round(weatherData.main.temp) + "°C";
        document.getElementById("humidity").innerText = weatherData.main.humidity + "%";
        document.getElementById("wind").innerText = weatherData.wind.speed + " km/h";

        const icon = weatherData.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;

        // Forecast
        const forecastContainer = document.getElementById("forecast");
        forecastContainer.innerHTML = "";

        const forecastList = forecastData.list.filter((_, index) => index % 8 === 0);

        forecastList.forEach(item => {

            const date = new Date(item.dt_txt).toLocaleDateString();
            const temp = Math.round(item.main.temp);
            const icon = item.weather[0].icon;

            forecastContainer.innerHTML += `
                <div class="bg-white/20 rounded-2xl p-4 flex items-center justify-between">
                    <div>
                        <h3 class="font-bold">${date}</h3>
                        <p>${temp}°C</p>
                    </div>
                    <img src="https://openweathermap.org/img/wn/${icon}.png">
                </div>
            `;
        });

    } catch (error) {
        console.log(error);
        alert("Error fetching weather");
    }
}