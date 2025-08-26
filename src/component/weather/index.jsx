import { useState,useEffect } from "react"
import Search from "../search"

export default function Weather(){
    const [search, setSearch]=useState('')
    const [loading,setLoading]=useState(false)
    const [weatherData,setweatherData]=useState(null)
    async function featchWeatherData(param){
        setLoading(true)
        try{
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=cbee44446dc3ce3b1fddef613f9d9cc5`)
            const data = await response.json()
            console.log(data,"data");
            if(data){
                setweatherData(data)
                setLoading(false)
            }
            

        }
        catch(e){
            setLoading(false)
            console.log(e);
            
        }
    }
    function getCurrentDate() {
        return new Date().toLocaleDateString('en-us',{
            weekday : 'long',
            month : 'long',
            day : 'numeric',
            year : 'numeric'
        })
        
    }
    function handleSearch() {
        featchWeatherData(search)
    }
    useEffect(() => {
        featchWeatherData("Bengaluru")
    }, [])
    
    console.log(weatherData);
    
    return <div>
        <Search
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
        />
        {
            loading ? <div className="loading">loading...</div> : 
            <div>
                <div className="city-name">
                    <h2>{weatherData?.name}, <span>{weatherData?.sys?.country}</span></h2>
                </div>
                <div className="date">
                    <span>{getCurrentDate()}</span>
                </div>
                <div className="temprature">{weatherData?.main?.temp}</div>
                <p className="description">
                    {weatherData && weatherData.weather && weatherData.weather[0] ? weatherData.weather[0].description : ''}
                </p>
                <div className="weather-info">
                    <div className="column">
                        <div>
                            <p className="wind">{weatherData?.wind?.speed}</p>
                            <p>Wind speed</p>
                        </div>
                    </div>
                     <div className="column">
                        <div>
                            <p className="humidity">{weatherData?.main?.humidity}</p>
                            <p>Humidity</p>
                        </div>
                    </div>
                </div>
            </div>
        }
    </div>
}