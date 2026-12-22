import axios from 'axios';
import { useEffect, useState } from 'react';

const URL = "https://studies.cs.helsinki.fi/restcountries"
const WEATHER_API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather?q="

const CountryResult = ({ country, onSelect }) => (
    <li>
        {country.name.common}
        <button onClick={() => onSelect(country.name.common)}>Show</button>
    </li>
)

async function fetch_weather(city, countryCode) {
    const res = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
        params: { q: `${city},${countryCode}`, appid: WEATHER_API_KEY, units: "metric" },
    })
    return res.data
}

async function fetch_countries() {
    return (await axios.get(`${URL}/api/all`)).data
}

async function fetch_country(countryName) {
    return (await axios.get(`${URL}/api/name/${countryName}`)).data
}

const SingleResult = ({ name }) => {
    const [country, setCountry] = useState(null);
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        fetch_country(name).then(setCountry)
    }, [name])

    useEffect(() => {
        if (!country) return
        fetch_weather(country.capital[0], country.cca2).then(setWeather)
    }, [country])

    return (!country || !weather) ? (<p>loading...</p>) : (
        <div>
            <h2>{country.name.common}</h2>
            <p>Capital: {country.capital}</p>
            <p>Area: {country.area}</p>

            <h3>Languages</h3>
            <ul>
                {
                    Object.values(country.languages).map(l => (<li key={l}>{l}</li>))
                }
            </ul>

            <h3>Weather in {country.name.common}</h3>

            <p>Temperature: {(weather.main.temp).toFixed(0)}°C</p>
            <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`} />
            <p>Wind: {weather.wind.speed} m/s</p>

            <img src={country.flags.svg} alt={country.flags.alt} width="300" />
        </div>
    )
}

const ResultList = ({ results, onSelect }) => (
    <ul>
        {results.map(r => <CountryResult key={r.cca3} country={r} onSelect={onSelect} />)}
    </ul>
)

const ResultView = ({ results, onSelect }) => {
    if (results.length == 0) {
        return (
            <p>No results found</p>
        )
    }
    else if (results.length == 1) {
        return (
            <SingleResult name={results[0].name.common} />
        )
    }
    else if (results.length > 10) {
        return (
            <p>Too many search results</p>
        )
    }
    else {
        return (<ResultList results={results} onSelect={onSelect} />)
    }
}
const App = () => {

    const [countries, setCountries] = useState([])
    useEffect(() => {
        fetch_countries()
            .then(data => setCountries(data))
    }, [])

    const [searchKey, setSearchKey] = useState("")
    const results = countries.filter(c => c.name.common.toLowerCase().includes(searchKey.toLowerCase()));

    function selectCountry(name) {
        setSearchKey(name)
    }

    return (
        <div>
            <label>
                <span>Search:</span>
                <input type="search" value={searchKey} onChange={(e) => setSearchKey(e.target.value)} />
            </label>

            <ResultView results={results} onSelect={selectCountry} />
        </div>
    )
}

export default App
