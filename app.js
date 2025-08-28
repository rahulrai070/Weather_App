const form = document.getElementById("weatherForm");
const cityName = document.getElementById("cityName");
const weatherResult = document.getElementById("weatherResult");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const city = cityName.value.trim();
    if (!city) return;

    const apiKey = "b1650d59dfd4f474df4d4e2b7afaae9e ";
    const url = `https://api.openweathermap.org/data/3.0/onecall/timemachine?lat={lat}&lon={lon}&dt={time}&appid={b1650d59dfd4f474df4d4e2b7afaae9e }`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        const { name, main, weather } = data;

        const temperature = main.temp;
        const humidity = main.humidity;
        const condition = weather[0].description;

        weatherResult.innerHTML = `
        <div class="card shadow-lg text-center" style="width: 18rem;">
                <div class="card-body">
                    <h4 class="card-title mb-3">${name}</h4>
                    <h5>Temperature: ${temperature}°C</h5>
                    <p>Humidity: ${humidity}</p>
                    <p>Condition: ${condition}</p>
                </div>
            </div>
        `;
    } catch (error) {
        weatherResult.innerHTML = `
        <div class="alert alert-danger w-50 text-center">${error.message}</div>
       
        `;
    }
});