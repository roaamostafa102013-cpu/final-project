var op=""
function button(operetion){
	 var r= document.getElementById("button");
	 r.hidden= false;
	 op=operetion
	 if (op=='+'){
	 	document.getElementById("op").src="https://cdn-icons-png.flaticon.com/512/7794/7794550.png"
	 }
	 else if(op=='-'){
	 	document.getElementById("op").src="https://pngimg.com/d/minus_PNG55.png"
	 }
	else if(op=='*'){
	 	document.getElementById("op").src="https://cdn-icons-png.flaticon.com/512/6372/6372150.png"
	 } 
	 else if(op=='/'){
	 	document.getElementById("op").src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Division_Sign.svg/250px-Division_Sign.svg.png"
	 } 
}
function chowdiv(){
	 var div1= document.getElementById("div1");
	 div1.hidden= true;
	 var div2= document.getElementById("div2");
	 div2.hidden= false;
	 playagain();
}
function change_an_Oprator1(){
	 var div1= document.getElementById("div1");
	 div1.hidden= false
	 var div2= document.getElementById("div2");
	 div2.hidden= true
}
function playagain1(){
	  var Num1=Math.floor(Math.random() * 10);
	  var Num2=Math.floor(Math.random() * 10);
	  document.getElementById("Num1").innerHTML=Num1;
	  document.getElementById("Num2").innerHTML=Num2;
}
function calculation1(){
	var answer=0
	var Num1=document.getElementById("Num1").innerHTML;
	var Num2=document.getElementById("Num2").innerHTML;
	if (op=='+'){
	    answer=Num1 *1 +  Num2 *1;
	 }
	 else if(op=='-'){
	 	answer=Num1-Num2;
	 }
	else if(op=='*'){
	 	answer=Num1*Num2;
	 } 
	 else if(op=='/'){
	 	answer=Num1/Num2;
	 }
 
     var score=document.getElementById("score").innerHTML;
	 var Number1=document.getElementById("Number1").value;
	 if(answer==Number1){
	 score=score *1 +1;
	}
	 else {
	 	score=score-1;
	 }
	 document.getElementById("score").innerHTML=score;
}