const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");
const userScore=document.querySelector("#userscore");
const compScore=document.querySelector("#compscore");
 let userScoreCount = 0
 let compScoreCount = 0



const compChoice=() =>{
    const options=["rock","paper","scissor"];
    let indx=Math.floor(Math.random()*3);
    return options[indx];
    };

    const drawGame=() => {
        msg.innerText="draw";
        msg.style.backgroundColor="blue";
    };
      


const Playgame= (userChoice) =>{
    console.log("User choice", userChoice);
    const computerChoice =compChoice();
    console.log("computer choice", computerChoice);
    
    
    if(userChoice===computerChoice){
        drawGame();
    }
    else{
    let userWin = false;
   
    if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "scissors" && computerChoice === "paper") ||
        (userChoice === "paper" && computerChoice === "rock")
    ) {
        userWin = true; // User wins in these cases
    }
    else{
        userWin=false;
    }
   
    showWinner(userChoice,computerChoice,userWin);
};
};


const showWinner=(userChoice,computerChoice,userWin)=>{
    if(userWin){
        userScoreCount++;
        userscore.innerText=userScoreCount;
        msg.innerText=`Congrats! you chose ${userChoice} and Computer chose ${computerChoice} and you won.`;
        msg.style.backgroundColor= "Green";
    }
    else{
        compScoreCount++;
        compscore.innerText=compScoreCount;
        msg.innerText=`Computer Won`;
        msg.style.backgroundColor="red";
    }
};

  






choices.forEach((choice)=>{
    choice.addEventListener("click",function(){
       
       const userChoice=choice.getAttribute("id");
       Playgame(userChoice);
       
   })
});