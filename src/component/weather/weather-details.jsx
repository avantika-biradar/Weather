import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react"


export function WeatherDetails(props){
    const api_url= `https://api.openweathermap.org/data/2.5/weather?q=${props.city}&appid=ff4318f31e306172d72b47b365d21fc8&units=metric`
    const [weather , setweatherData]=useState({name:null,main:{temp:0,humidity:0},weather:[{description:''}]});
    const [now]=useState(new Date());

    function LoadWeatherData(){
        axios.get(api_url).then(response=>{
            setweatherData(response.data);
        })
    }

    useEffect(()=>{
        LoadWeatherData();
    },[props])

    return(
        <div className="container-fluid bg-dark text-white p-3 rounded rounded-4">
            <div>
                <span className="bi bi-geo fs-3 fw-bold">{weather.name}</span>
                <br/>
                {moment(now).format('dddd DD , MMMM YYYY')}
            </div>
            <div className="mt-4">
                <span className="fs-1 fw-bold text-white">{weather.main.temp}&deg;C</span>
                <br/>
                <span >[{weather.weather[0].description.toUpperCase()}]</span>
                <span>{weather.main.humidity}<span className="bi bi-thermometer"></span>Humidity</span>
            </div>
        </div>
    )
}