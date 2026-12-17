import './style.css'

const inputTip = document.getElementById("tipInput");
const inputPercent = document.getElementById("tipPercentage");
const calculate = document.getElementById("bttn");
const tip = document.getElementById("tipDisplay");
const total = document.getElementById("totalDisplay");
const clear = document.getElementById("clear");

calculate.addEventListener(("click"), function(){
   const totalCalc = Number(inputTip.value);
   const tipcalc = Number(inputPercent.value);

   const tipFinal = totalCalc*tipcalc/100;
   const totalFinal = tipFinal + totalCalc;

   tip.textContent= tipFinal;
   total.textContent= totalFinal;
  // console.log("testing developer")
})
inputPercent.addEventListener("keydown", function(event){
  if(event.key==="Enter"){
    calculate.click();
  }
})

clear.addEventListener("click", function(){
  // console.log("testing button dev");
  tip.textContent=0;
  total.textContent=0;
  inputTip.value="";
  inputPercent.value="";
})
