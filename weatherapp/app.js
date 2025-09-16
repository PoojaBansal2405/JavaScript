const apiKey="0c829ba49e252527cc2d245ec70dd00b";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const city=document.querySelector("#city");
const btn=document.querySelector(".btn");
const img=document.querySelector(".img");

async function checkweather(city){
    const response=await fetch (apiUrl+city+ `&appid=${apiKey}`);
    var data= await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML=data.name;
     document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°c";
     document.querySelector(".sky").innerHTML=data.weather[0].main ;
     document.querySelector(".windspeed").innerHTML=data.wind.speed + "km/hr";
     document.querySelector(".weatherinfo").style.display="block";

     if(data.weather[0].main=="Clouds"){
        img.src="C:\users\pooja\OneDrive\Pictures\Screenshots\Screenshot 2025-05-05 145921.png";
     }
     else if(data.weather[0].main=="Clear"){
       img.src="C:\users\pooja\OneDrive\Pictures\Screenshots\Screenshot 2025-05-05 145921.png";
     }
     else if(data.weather[0].main=="Rain"){
        img.src="C:\users\pooja\OneDrive\Pictures\Screenshots\Screenshot 2025-05-05 145921.png";
     }
     else if(data.weather[0].main=="Drizzle"){
        img.src="C:\users\pooja\OneDrive\Pictures\Screenshots\Screenshot 2025-05-05 145921.png";
     }
     else if(data.weather[0].main=="Mist"){
        img.src="C:\users\pooja\OneDrive\Pictures\Screenshots\Screenshot 2025-05-05 145921.png";
     }

 }
 



btn.addEventListener("click",function(){
checkweather(city.value);
})
