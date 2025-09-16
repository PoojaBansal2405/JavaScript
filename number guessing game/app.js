let guess = prompt("enter your guess");

let number = Math.floor(Math.random()*9)+1

function guessNumber(){
if(number===guess){
    console.dir("Hurray! You guessed it right");
}
else if(guess==="quit"){
    console.dir("start new");
    prompt("guess again")
    guessNumber();
}
else{
    console.dir("wrong guess");
    prompt("Guess another number");
    guessNumber();
}
};

guessNumber();



