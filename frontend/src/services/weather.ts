export const weatherAPI = {
    getCityCoordinates: async(cityName: string) => {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=pt&format=json`;

        const response = await fetch(url);
        const data = await response.json();

        if (!data.results || data.results.length === 0)
        {
            throw new Error('Cidade não encontrada');
        }

        return {
            lat: data.results[0].latitude,
            lon: data.results[0].longitude,
            name: data.results[0].name
        };
    },

    getCurrentWeather: async (lat: number, lon: number) => {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;

        const response = await fetch(url);
        const data = await response.json();

        console.log("Resposta da API de Clima:", data.current);
        console.log("Resposta da API de Clima:", data.current.temperature_2m);

        return {
            temperatura: data.current.temperature_2m,
            humidity: data.current.relative_humidity_2m,
            code: data.current.weather_code
        };
    }
};