let result=document.querySelector(".result");
let btn=document.querySelector(".btn");
const calcBmi=()=>{
    let height=document.querySelector("#height").value;
    let weight=document.querySelector("#weight").value;
if(weight=="" || height=="" || weight<=0 || height<=0){
    result.innerText = "Pls Enter Valid values";
    return;
}

let heightMeters = height/100 ;
let bmi = weight /( heightMeters * heightMeters );

let category = "";
if (bmi <18.5){
    category = "underweight";
} else if (bmi>=18.5 && bmi<24.9){
    category="Normal Weight";
} else if (bmi>=24.9 && bmi <29.9){
    category="Overweight";
}
else{
    category="Obese";
}

result.innerHTML = `${bmi} : ${category}`;
};

btn.addEventListener("click",calcBmi);