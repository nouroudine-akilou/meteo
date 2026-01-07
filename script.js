const apiKey = "f0dd2dc0c0358dd4642deb5d48c3aefa";

function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "❌ Entrez une ville";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=fr&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                result.innerHTML = "❌ Ville non trouvée";
            } else {
                result.innerHTML = `
                    <h3>${data.name}</h3>
                    <p>🌡️ Température : ${data.main.temp} °C</p>
                    <p>☁️ Météo : ${data.weather[0].description}</p>
                    <p>💧 Humidité : ${data.main.humidity}%</p>
                    <p>💨 Vent : ${data.wind.speed} km/h</p>
                `;
            }
        })
        .catch(() => {
            result.innerHTML = "⚠️ Erreur de connexion";
        });
}
