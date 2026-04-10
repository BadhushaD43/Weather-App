import { useState } from 'react'
import './App.css';
// images import for app form assets folder
import sunnyIcon from './assets/sunny.png'
import cloudyIcon from './assets/cloudy.png'
import fogIcon from "./assets/fog.png"
import thunderIcon from './assets/thunderstorm.png';
import overcastIcon from './assets/overcast.png'
import cloudsunIcon from './assets/cloudwithsun.png'
import rainIcon from './assets/rain_cloud.png'
import sunrainIcon from './assets/sunrainIcon.png'
import snowIcon from './assets/snow.png'
import searchicon from './assets/searchicon.png'
import humidityicon from './assets/humidityicon.png'
import windbloicon from './assets/windbloicon.png'

// weather detail ui
const WeatherDetails =({icon,temp,city,contry,lat,log,humidity,windblo})=>{
  return(
    <>
    <div className="image">
      <img src={icon} alt="Image" />
    </div>
    <div className="temp">{temp}°C
      </div>
      <div className="location">{city}</div>
      <div className="contry">{contry}</div>
      <div className="cord">
        <div>
          <span className="lat">Latitude</span>
          <span>{lat}</span>
        </div>
         <div>
          <span className="log">Longitude</span>
          <span>{log}</span>
        </div>
      </div>
      <div className="data-hw">
        <div className="element">
          <img src={humidityicon} alt="humidity" className='icon-hw'/>
          <div className="data">
            <div className="humidity-percent">{humidity}%</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={windbloicon} alt="windblo" className='icon-hw'/>
          <div className="data">
            <div className="wind-percent">{windblo}km/h</div>
            <div className="text">Wind speed</div>
          </div>
        </div>
      </div>
    </>
  )
}

function App() {


// variable for api key
  let api_key ="a4e381c6c4795909b2dcc5ef7e5fed90";

//  calling  usestate variables
const [text, setText] = useState("Trichy");
const [icon, setIcon] = useState(sunnyIcon);
const [temp, setTemp] = useState(0);
const [city, setCity] = useState("Trichy");
const [contry , setContry] = useState("IN");
const [lat , setLat] = useState(0);
const [log , setLog] = useState(0);
const [humidity , setHumidity] = useState(0);
const [windblo , setWindblo] = useState(0);
const [cityNotFound, setCityNotFound] = useState(false);
const [loading, setLoading] = useState(false);

// weather icon png


const weatherIconMap ={
  '01d' : sunnyIcon,
  '01n' : sunnyIcon,
  '02d' : cloudsunIcon,
  '02n' : cloudsunIcon,
  '03d' : cloudyIcon,
  '03n' : cloudyIcon,
  '04d' : overcastIcon,
  '04n' : overcastIcon,
  '09d' : rainIcon,
  '09n' : rainIcon,
  '10d' : sunrainIcon,
  '10n' : sunrainIcon,
  '11d' : thunderIcon,
  '11n' : thunderIcon,
  '13d' : snowIcon,
  '13n' : snowIcon,
  '50d' : fogIcon,
  '50n' : fogIcon,
};

// linking api key 

const search=async()=>{
  setLoading(true);
  // Implement search functionality here
  let url =`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=metric`;
try{
 let res= await fetch (url);
 let data = await res.json(); 
 
 console.log(data);

if(data.cod==="404"){
  setCityNotFound(true);
  alert("City not found! Please enter a valid city name.");
  setLoading(false);
  return;
}

setHumidity(data.main.humidity);
setWindblo(data.wind.speed);
setTemp(Math.floor(data.main.temp));
setCity(data.name);
setContry(data.sys.country);
setLog(data.coord.lon);
setLat(data.coord.lat);
const weatherIconCode = data.weather[0].icon;
setIcon(weatherIconMap[weatherIconCode] || sunnyIcon);
setCityNotFound(false);

}
catch(error){
  console.log("Error fetching weather data:", error); 

}
finally{
  setLoading(false); }
};

// city usestate definding

const cityFind = (e)=>{
setText(e.target.value);
}

const handlesearch =(e)=>{
  if(e.key==="Enter"){
    search();
  }
}

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input type="text" className='cityInput' placeholder="Enter city name" onChange={cityFind} value={text} onKeyDown={handlesearch}/>
          <div className="search-icon">
            <img src={searchicon} alt="search" onClick={()=>search()}/>
          </div>
          
        </div>
        {/* calling app detais */}
        <WeatherDetails icon={icon} temp={temp} city={city} contry={contry} lat={lat} log={log}
        humidity={humidity} windblo={windblo} weatherIconMap={weatherIconMap}
        />
        </div>
    </>
  )
}

export default App
