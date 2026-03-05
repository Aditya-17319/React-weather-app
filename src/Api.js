 const API_URL="https://api.openweathermap.org/data/2.5/weather";
   const API_KEY = import.meta.env.VITE_SECRET;
 async function getWeatherInfo(city){
        try{
          let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse= await response.json();
        console.log(jsonResponse);
        let result={
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,

        }
        console.log(result);
        return result;
        }catch(err){
            throw err;
        }
        
    }
    export {getWeatherInfo};