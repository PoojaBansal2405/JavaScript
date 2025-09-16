const apiKey = "0c829ba49e252527cc2d245ec70dd00b";

fetch("places.json")
.then(res => res.json())
.then(data=>{
    let container = document.querySelector(".cards");

    data.forEach(place =>{
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
        <h2>${place.city}</h2>
        <p>${place.info}</p>
        <button class="btn">Show Weather</button>
        <div class="weather">Click button for weather</div>

        `;

         card.querySelector(".btn").addEventListener("click", () => {
        getWeather(place.city, card);
      });
            container.appendChild(card);

       

    });
})
 .catch(err => console.error("Error loading JSON:", err));






 async function getWeather(city , cardElement){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{
        let res = await fetch(url);
        let data = await res.json();

        if(data.cod!=200){
            cardElement.querySelector(".weather").innerText = "Weather not found!";
      return;
    }

    let desc = data.weather[0].description;
    let temp = data.main.temp;

            cardElement.querySelector(".weather").innerText = `${desc} , ${temp}`;
        }catch (err) {
    console.error(err);
    cardElement.querySelector(".weather").innerText = "Error fetching weather";
        
    }
 }