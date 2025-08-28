import { useState } from 'react'
import axios from 'axios'

const Weather = () => {
    const [data, setData] = useState(null)
    const [searchCity, setSearchCity] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [err, setErr] = useState('')

    const key = 'c852c29ea24d7a1c8d10828b5bd73619'
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        if(!searchCity) return
        
        setIsLoading(true)
        setErr('')
        
        try {
            let result = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${key}&units=metric`)
            setData(result.data)
        } catch(e) {
            setErr('Something went wrong')
        }
        setIsLoading(false)
    }
    
    return(
        <div className='app'>
            <h1>Weather App</h1>
            <form onSubmit={handleSubmit}> 
                <input
                    type="text"
                    value={searchCity}
                    onChange={e => setSearchCity(e.target.value)}
                    placeholder="Type city name..."
                />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Loading...' : 'Search'}
                </button>
            </form>

            {err && <p style={{color: 'red'}}>{err}</p>}

            {data && (
                <div className="result">
                    <h2>{data.name} ({data.sys.country})</h2>
                    <div>
                        <p className="temp">{Math.round(data.main.temp)}°C</p>
                        <p>{data.weather[0].description}</p>
                    </div>
                    <div className="info">
                        <p>Feels: {Math.round(data.main.feels_like)}°C</p>
                        <p>Humidity: {data.main.humidity}%</p>
                        <p>Wind: {data.wind.speed} m/s</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Weather