const boxes=document.querySelectorAll(".box");
const msg=document.querySelector(".msg");


const win_pattern = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

 let is0=true;



boxes.forEach((box)=>{
box.addEventListener('click',function(){
    console.log("button was clicked");
    if(is0){
        box.innerText="0";
        is0=false;
    }
    else{
        box.innerText='X';
        is0=true;
    }
    box.disabled=true;
    check_winner();

})
});
const check_winner=()=>{
for(let pattern of win_pattern){
   
    // let pos1Val = boxes[pattern[0]].innerText;
    // let pos2Val = boxes[pattern[2]].innerText;
    // let pos3Val = boxes[pattern[3]].innerText;
    
    if(boxes[pattern[0]].innerText != "" && boxes[pattern[1]].innerText != "" && boxes[pattern[2]].innerText != ""){
        if(boxes[pattern[0]].innerText===boxes[pattern[1]].innerText && boxes[pattern[1]].innerText===boxes[pattern[2]].innerText){
           msg.innerText=`Congrats the winner is ${boxes[pattern[0]].innerText}`;
           
           
        }
    }
  }
};