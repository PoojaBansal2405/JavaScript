// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response=>{
//       if(!response.ok){
//         throw new Error("could not fetch");
//       }
//       return response.json();
//     })
//     .then(data =>console.log(data.name))
//     .catch(error=>console.error(error));


let para= document.querySelector(".factPara");
const pname=document.querySelector("#pokemonName");
const btn=document.querySelector(".btn");
const pokimg=document.querySelector(".pokimg")

const getfacts= async() =>{
    let pokemonname=pname.value.trim().toLowerCase();
    if(!pokemonname){
        para.innerText="Please enter a pokemon name";
    }

    let url=`https://pokeapi.co/api/v2/pokemon/${pokemonname}`
    try{
    let response=await fetch(url) 
    console.log(response);
    let data= await response.json();
    console.log(data);
    para.innerText=data.name;
    console.log(data.name);
    let imgurl=data.sprites.front_default;
    pokimg.src=imgurl;
    pokimg.style.display="block";

}catch(error){
    return para.innerText="pokemon not found"
}
};


// getfacts();

 btn.addEventListener("click",getfacts);





    





    




