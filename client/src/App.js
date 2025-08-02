const API_KEY = "YOUR_OPENWEATHER_API_KEY";

async function fetchWeather() {
    const city = document.getElementById("city").value;
    if (!city) return;
    
    const errorMessage = document.getElementById("error-message");
    const weatherInfo = document.getElementById("weather-info");

    errorMessage.textContent = "";
    weatherInfo.innerHTML = "";

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
        );
        const data = await response.json();

        if (data.error) {
            errorMessage.textContent = "City not found. Please enter a valid city name.";
        } else {
            weatherInfo.innerHTML = `
                <h2>${data.location.name}, ${data.location.country}</h2>
                <p>${data.current.condition.text}</p>
                <p class="temperature">${data.current.temp_c}°C</p>
                <p>Humidity: ${data.current.humidity}%</p>
                <p>Wind Speed: ${data.current.wind_kph} km/h</p>
            `;
        }
    } catch (error) {
        errorMessage.textContent = "An error occurred. Please try again.";
    }
}
