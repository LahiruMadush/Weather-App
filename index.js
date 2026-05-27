const apiKey = 'c28afb8e7264e9f0c53ebab3a899378d';

function getWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const temp = Math.round(data.main.temp);
            const weatherDesc = data.weather[0].description;
            const windSpeed = data.wind.speed;
           

            document.getElementById('weatherInfo').innerHTML = `
                <div class="weather-card">
                    <div class="weather-header">
                        <h2>${city}</h2>
                        <p>${new Date().toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}</p>
                    </div>
                    <div class="weather-details">
                        <div class="weather-item">
                            <i class="fas fa-temperature-high"></i>
                            <div class="label">Temperature</div>
                            <div class="value">${temp}°C</div>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-cloud"></i>
                            <div class="label">Condition</div>
                            <div class="value">${weatherDesc.charAt(0).toUpperCase() + weatherDesc.slice(1)}</div>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-wind"></i>
                            <div class="label">Wind Speed</div>
                            <div class="value">${windSpeed} m/s</div>
                        </div>
                      
                      
                    </div>
                </div>
            `;
        })
        .catch(error => {
            document.getElementById('weatherInfo').innerHTML = `
                <div class="weather-card">
                    <div class="weather-header">
                        <h2>Error</h2>
                        <p>Failed to retrieve weather data for ${city}. Please try again later.</p>
                    </div>
                </div>
            `;
            console.error("Error fetching the weather data:", error);
        });
}