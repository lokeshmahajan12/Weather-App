document.addEventListener("DOMContentLoaded", () => {
    const cityInput = document.getElementById("city-input");
    const getweatherbtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");
    const errorMsgDisplay = document.getElementById("error-message");

    const API_KEY = "355e881901bad2919927e045c57f3758";

    getweatherbtn.addEventListener("click", async() => {
        const city = cityInput.value.trim();
        if (!city) return;

        //it my throw error
        // server /database is always in another container
        try {
            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData);
        } catch (error) {
            showError("Failed to fetch weather data. Please try again later.");
            console.error("Error fetching weather data:", error);
            return;
        }
    });

    async function fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);
        console.log(typeof response);
        console.log(response);

        if (!response.ok) {
            throw new Error("city not found");
        }

        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        return data;
    }

    function displayWeatherData(data) {
        console.log(data);
        const { name, main, weather } = data;
        cityNameDisplay.textContent = `City name :${name}`;
        temperatureDisplay.textContent = `Temperature :${main.temp} °C`;
        descriptionDisplay.textContent = `Description :${weather[0].description}`;

        //unlock the display
        weatherInfo.classList.remove("hidden");
        errorMsgDisplay.classList.add("hidden");
    }

    function showError(message) {
        weatherInfo.classList.remove("hidden");
        errorMsgDisplay.classList.remove("hidden");
    }
});

//`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`