    // Снежинки
    const snowContainer = document.getElementById('snowContainer');

    for (let i = 0; i < 150; i++) {
    let flake = document.createElement('div');
    flake.className = 'snowflake';
    const size = (Math.random() * 10 + 3) + 'px';
    flake.style.width = size;
    flake.style.height = size;
    flake.style.left = Math.random() * 120 - 10 + 'vw';
    flake.style.top = Math.random() * -100 + 'vh';
    flake.style.animationDuration = (Math.random() * 12 + 6) + 's';
    flake.style.animationDelay = Math.random() * 12 + 's';
    flake.style.opacity = Math.random() * 0.4 + 0.55;
    const drift = (Math.random() * 120 - 60) + 'vw';
    flake.style.setProperty('--drift', drift);
    snowContainer.appendChild(flake);
    }

    // API Open-Meteo
    const tempEl = document.getElementById('temp');
    const feelsEl = document.getElementById('feels');
    const descEl  = document.getElementById('desc');
    const detailsEl = document.getElementById('details');

    const API_URL = 'https://api.open-meteo.com/v1/forecast';
    const params = {
    latitude: 51.16,
    longitude: 71.47,
    current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,surface_pressure',
    timezone: 'Asia/Almaty'
    };

    function getWeatherDescription(code) {
    const codes = {
        0:   'Ясно',
        1:   'Преимущественно ясно',
        2:   'Переменная облачность',
        3:   'Пасмурно',
        45:  'Туман',
        71:  'Небольшой снег',
        73:  'Умеренный снег',
        75:  'Сильный снег',
        77:  'Снежные зёрна',
        85:  'Снег с ливнем'
    };
    return codes[code] || 'Снег / метель';
    }

    async function updateWeather() {
    try {
        const url = `${API_URL}?${new URLSearchParams(params)}`;
        const res = await fetch(url);
        const data = await res.json();
        const current = data.current;

        const temp = Math.round(current.temperature_2m);
        const feels = Math.round(current.apparent_temperature);
        const wind = Math.round(current.wind_speed_10m);
        const humidity = current.relative_humidity_2m;
        const pressure = Math.round(current.surface_pressure * 0.75006); // hPa → мм рт.ст.
        const weatherCode = current.weather_code;

        tempEl.textContent = `${temp}°`;
        feelsEl.textContent = `ощущается как ${feels}°`;
        descEl.textContent = getWeatherDescription(weatherCode);
        detailsEl.innerHTML = `Ветер ${wind} м/с • Влажность ${humidity}% • Давление ${pressure} мм рт.ст.`;
    } catch (err) {
        console.error(err);
        descEl.textContent = 'Ошибка загрузки...';
    }
    }

    updateWeather();
    setInterval(updateWeather, 15 * 60 * 1000);