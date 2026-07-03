var Number1= document.getElementById("num1");
var Number2= document.getElementById("num2");
var Result=document.getElementById("result");
var Btn= document.getElementById("btn");

Btn.onmouseover=function(){
    Btn.style.backgroundcolor="purple"
}

Btn.onmouseover=function(){
    Btn.style.backgroundcolor="blue"
}

function add(){
    var total=Number(num1.value)+Number(num2.value);
    Result.textContent="total";

}