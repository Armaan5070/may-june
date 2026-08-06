import {WEATHER_API_KEY} from "./config.js"
async function getWeather() {
    try {
        let city = document.body.querySelector("#searchinput").value;
        let place = document.body.querySelector(".city");
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=${WEATHER_API_KEY}`)
        // console.log(response)
        const data = await response.json();
        if (!response.ok) {
            throw new Error("Error");
            place.innerHTML = "Invalid place";
        }
        console.log(data.weather[0].id);
        let container = document.body.querySelector(".container");

        console.log(data);
        let id = (data.weather[0].id);
        const capitalized =
            city.charAt(0).toUpperCase()
            + city.slice(1)
        place.innerHTML = capitalized;

        const sunsetunix = data.sys.sunset;
        const sunriseunix = data.sys.sunrise;
        const sunrise = new Date(sunriseunix * 1000);
        const sunset = new Date(sunsetunix * 1000);
        const sunriseTime = sunrise.toLocaleTimeString("en-IN", {
            hour: '2-digit',
            minute: '2-digit',
        });

        const sunsetTime = sunset.toLocaleTimeString("en-IN", {
            hour: '2-digit',
            minute: '2-digit',
        });

        const windspeed = data.wind.speed;
        const humidity = data.main.humidity;
        let image = document.body.querySelector(".emoji");
        let mainweather = document.body.querySelector(".mainweather");
        let temp = document.body.querySelector(".temp");
        // let mintemp = document.body.querySelector(".min-temp");
        temp.innerHTML = `Temp. = ${eval((data.main.temp - 273.16).toFixed(2))}℃`
        // mintemp.innerHTML = `Min Temp. = ${eval((data.main.temp_min - 273.16).toFixed(2))}℃`
        if (id >= 200 && id < 300) {
            image.src = "thunder.svg";

        }
        else if (id >= 300 && id < 400) {
            image.src = "drizzle.svg";
            mainweather.innerHTML = "Drizzle";

        }
        else if (id >= 500 && id < 600) {
            image.src = "rain.svg";
            mainweather.innerHTML = "Rain";

        }
        else if (id >= 600 && id < 700) {
            image.src = "snowy-6.svg";
            mainweather.innerHTML = "Snowy";
        }
        else if (id >= 701 && id < 800) {
            image.src = "fog.svg";
            mainweather.innerHTML = "Fog & Smoke";

        }
        else if (id == 800) {
            image.src = "day.svg";
            mainweather.innerHTML = "Clear Sky";
        }
        else {
            image.src = "cloudy.svg";
            mainweather.innerHTML = "Clouds";

        }

        const report = document.body.querySelector(".report");
        report.innerHTML = `Sunrise: ${sunriseTime}    Sunset: ${sunsetTime}\n
        Wind: ${windspeed}m/s\nHumidity: ${humidity}`
        
    } catch (error) {
        console.log(error)
    }
}

let city = document.body.querySelector("#searchinput");

city.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        getWeather()
    }
})

let searchbutton = document.body.querySelector(".searchbutton");

searchbutton.addEventListener('click', ()=>{getWeather()});