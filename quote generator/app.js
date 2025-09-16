let btn = document.querySelector(".btn");
let quote=document.querySelector(".quote");

const quotes=['We cannot solve problems with the kind of thinking we employed when we came up with them.' ,
   ' When you give joy to other people, you get more joy in return. You should give a good thought to the happiness that you can give out.',
   'It is only when we take chances that our lives improve. The initial and the most difficult risk we need to take is to become honest.',
  'The road to success and the road to failure are almost exactly the same.',
   'Life is short. Smile while you still have teeth.',
   'To love oneself is the beginning of a lifelong romance',
   'Self-love has very little to do with how you feel about your outer self. It’s about accepting all of yourself.'



    ]

const generateQuote= () => {
let indx=Math.floor(Math.random() *(quotes.length));
quote=(quotes[indx]);

}

quote.addEventListener("click",function(){
   generateQuote();
    btn.innerText=quote;


});

