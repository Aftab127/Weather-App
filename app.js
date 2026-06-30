let day=document.querySelector(".day");

let date=document.querySelector(".date");

let time=document.querySelector(".time");

let citynm=document.querySelector(".cityname");

let iconimage=document.querySelector(".icon");

let tempvalue=document.querySelector(".tempValue");

let humidityvalue=document.querySelector(".hmdtValue");

let windvalue=document.querySelector(".windValue");

let citysearch=document.getElementById("citysrch");

let wth=document.querySelector(".wt");
wth.addEventListener("click",function(){
    console.log("button clicked");
    if(citysearch.value === ""){
        alert("Please enter a city name");
        return;
    }
    getWeatherData(citysearch.value.trim());
    getForecast(citysearch.value.trim());
    citysearch.value = "";
});

// Load default city weather on page refresh
window.addEventListener("DOMContentLoaded", function() {
    const defaultCity = "Madinah";
    citynm.innerHTML = defaultCity;
    getWeatherData(defaultCity);
    getForecast(defaultCity);
});
let data;
async function getWeatherData(city) {
    let apilink=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=4abe2095c6d88c3dbd50cb143d507325&units=metric`;
    let response = await fetch(apilink);
    data = await response.json();
    console.log("Weather API Response:", data);
    
    let shehar=data.name;
    let country=data.sys.country;
    citynm.innerHTML=`${shehar}, ${country}`;
    
    tempvalue.innerHTML=Math.round(data.main.temp) + "°C";;

    windvalue.innerHTML=data.wind.speed + " km/h";

    humidityvalue.innerHTML=data.main.humidity + "%";

    let iconcode = data.weather[0].icon;
    let iconurl = `https://openweathermap.org/img/wn/${iconcode}@2x.png`;
    iconimage.src = iconurl;
    iconimage.style.display="inline";
    console.log(iconurl);


}


let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let currentDay = new Date().getDay();
day.innerHTML = days[currentDay];

const now = new Date();
const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
const formattedDate = now.toLocaleDateString('en-US', dateOptions);
date.innerHTML = formattedDate;

function livetime()
{
    let currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit',  });
    time.innerHTML = currentTime;
}
livetime();
setInterval(livetime, 1000);

let day1=document.querySelector(".day1");
let day2=document.querySelector(".day2");
let day3=document.querySelector(".day3");
let day4=document.querySelector(".day4");
async function getForecast(city) {
  let apilink = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=4abe2095c6d88c3dbd50cb143d507325&units=metric`;
  let response = await fetch(apilink);
  let data = await response.json();
  console.log("Forecast API Response:", data);

  if (data.cod !== "200") {
    alert("Error: " + data.message);
    return;
  }

  for (let i = 8; i < data.list.length; i += 8) { // every ~24 hours
    let day = data.list[i]; // Example: first daylet day = data.list[8];
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    
    let date = new Date(day.dt * 1000).getDay();
    let currentDay = days[date];
    console.log(currentDay);
    let iconcode = day.weather[0].icon;
    let iconurl = `https://openweathermap.org/img/wn/${iconcode}@2x.png`;
    let temp = Math.round(day.main.temp);
    if(i==8)
    {
        let heading=day1.querySelector("h2");
        heading.innerHTML=currentDay;
        let forecastIcon=day1.querySelector("img");
        forecastIcon.src=iconurl;
        forecastIcon.style.display="inline";
        let temperature=day1.querySelector("h1");
        temperature.innerHTML=temp+"°C";
    }
    else if(i==16)
    {
        let heading=day2.querySelector("h2");
        heading.innerHTML=currentDay;
        let forecastIcon=day2.querySelector("img");
        forecastIcon.src=iconurl;
        forecastIcon.style.display="inline";
        let temperature=day2.querySelector("h1");
        temperature.innerHTML=temp+"°C";
    }
    else if(i==24)
    {
        let heading=day3.querySelector("h2");
        heading.innerHTML=currentDay;
        let forecastIcon=day3.querySelector("img");
        forecastIcon.src=iconurl;
        forecastIcon.style.display="inline";
        let temperature=day3.querySelector("h1");
        temperature.innerHTML=temp+"°C";
    }
    else if(i==32)
    {
        let heading=day4.querySelector("h2");
        heading.innerHTML=currentDay;
        let forecastIcon=day4.querySelector("img");
        forecastIcon.src=iconurl;
        forecastIcon.style.display="inline";
        let temperature=day4.querySelector("h1");
        temperature.innerHTML=temp+"°C";    
    }
        console.log("Forecast for", date); }
    
 }

