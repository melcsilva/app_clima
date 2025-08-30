document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return alert("Digite uma cidade");

  try {
    // pegar latitude e longitude da cidade
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) throw new Error("Cidade não encontrada");

    const { latitude, longitude, name } = geoData.results[0];

    // buscar clima atual
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherRes.json();
    const weather = weatherData.current_weather;

    document.getElementById("city").innerText = `Cidade: ${name}`;
    document.getElementById("temperature").innerText = `Temperatura: ${weather.temperature}°C`;
    document.getElementById("description").innerText = `Código do clima: ${weather.weathercode}`;
    document.getElementById("wind").innerText = `Vento: ${weather.windspeed} km/h`;
  } catch (error) {
    alert(error.message);
  }
}
