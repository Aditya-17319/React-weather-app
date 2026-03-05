import {useState} from "react";
import TextField from '@mui/material/TextField';
import "./searchbox.css";
import Button from '@mui/material/Button';
import {getWeatherInfo} from "./Api.js";

export default function Searchbox({updateInfo}){
    let[city,setCity]=useState("");
    let[error,setError]=useState(false);
   let handleChange=(event)=>{
        return setCity(event.target.value);
        
    }
    let handleSubmit=async(event)=>{
        try{
          event.preventDefault();
          setError(false);
        setCity("");
        
        let newInfo=await getWeatherInfo(city);
        updateInfo(newInfo);
        
        }catch{
           setError(true);
        }
        
    }
    return(
        <>
        <div className="searchbox">
           
            <form onSubmit={handleSubmit}>
              <TextField onChange={handleChange} id="City" label="CityName" variant="outlined" value={city} required />

              <br></br><br></br>
               <Button variant="contained" type="submit">Search</Button>
               {error && <p style={{color:"red"}}>no information is availabe for this name</p>}
            </form>
            
        </div>
        </>
    )
}