document.addEventListener('DOMContentLoaded',()=>{
const cityinput=document.getElementById("city-input");
const getweinput=document.getElementById("get-weather-btn");
const weatherinfo=document.getElementById("weather-info");
const cityname= document.getElementById("city-name");
const tempinfo= document.getElementById("temperature");
const descinfo= document.getElementById("description");
const errorinfo= document.getElementById("error-message");
const myapikey="a7a7df367eebfeeb5399247dd50558d3";
    getweinput.addEventListener("click",async()=>{
        const city=cityinput.value.trim();
        if(!city) return displayerror() ;
        try {
          const wdata=  await fetchwdata(city);
          displaywdata(wdata);
        } catch (error) { 
            displayerror();
        }
    })
    async function fetchwdata(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myapikey}&units=metric`;
        const response=await fetch(url);
        if(!response.ok){
            throw new Error("city not found");
        }
        const data =await response.json();
        return data;
    }
    function displaywdata(weatherdata){
        const {name,main,weather}=weatherdata;
        cityname.textContent=name;
        tempinfo.textContent=`Temperature :${main.temp}`;
        descinfo.textContent=`weather:${weather[0].description}`
        weatherinfo.classList.remove("hidden");
        errorinfo.classList.add('hidden');
    }
    function displayerror(){
        weatherinfo.classList.add('hidden');
        errorinfo.classList.remove('hidden');
    }
});