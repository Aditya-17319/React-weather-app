import {useState} from "react";
import Searchbox from "./Searchbox.jsx";
import InfoBox from "./InfoBox.jsx";
export default function WeatherApp(){
    const[weatherInfo,setWeatherInfo]=useState({
        city:"Delhi",
        feelslike:24.84,
        temp:25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:47,
        weather:"haze",
    })
    let updateInfo=(result)=>{
        return setWeatherInfo(result);
    }
    return(
        <>
        <div style={{textAlign:"center"}}>
          <h1 style={{color:"brown"}}>WeatherApp</h1>
        <Searchbox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
        </div>
        
        </>
    )
}