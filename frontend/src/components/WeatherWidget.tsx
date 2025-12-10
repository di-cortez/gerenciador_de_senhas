import { useState, useEffect } from 'react';
import { weatherAPI } from '../services/weather';
import styles from '../styles/Weather.module.css';

export default function WeatherWidget() {
    const [city, setCity] = useState('Itajuba'); //começa em itajubá
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // busca automaticamente ao carregar
    useEffect(() => {
        handleSearch();
    }, []);

    const handleSearch = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // ecnontra as coordenadas
            const coords = await weatherAPI.getCityCoordinates(city);
            
            // pega o clima
            const data = await weatherAPI.getCurrentWeather(coords.lat, coords.lon);
            
            setWeather({ ...data, name: coords.name });
        } catch (err) {
            setError('Cidade não encontrada');
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    // como está o tempo
    const getWeatherDescription = (code: number) => {
        if (code === 0) return 'Céu Limpo ☀️';
        if (code >= 1 && code <= 3) return 'Parcialmente Nublado ⛅';
        if (code >= 45 && code <= 48) return 'Nevoeiro 🌫️';
        if (code >= 51 && code <= 67) return 'Chuva 🌧️';
        if (code >= 80 && code <= 99) return 'Tempestade ⛈️';
        return 'Clima Variável';
    };

    return (
        <div className={styles.card}>
            <form onSubmit={handleSearch} className={styles.cityForm}>
                <input 
                    type="text" 
                    value={city} 
                    onChange={(e) => setCity(e.target.value)}
                    placeholder=""
                    className={styles.input}
                />
                <button type="submit" className={styles.button}>🔍</button>
            </form>

            {loading && <p>Carregando...</p>}
            
            {error && <p className={styles.error}>{error}</p>}

            {weather && !loading && (
                <div className={styles.weatherInfo}>
                    <h3>{weather.name}</h3>
                    <p className={styles.temp}>{weather.temperatura !== undefined ? weather.temperatura : '--'}°C</p>
                    <p className={styles.details}>
                        {getWeatherDescription(weather.code)}
                    </p>
                    <small>Umidade: {weather.humidity}%</small>
                </div>
            )}
        </div>
    );
}