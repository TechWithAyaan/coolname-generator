    var tarif =["Good","Genuis","Smart","Champion","Legend","Coder","Developer","RockStar","Handsome","Great","Sharp","Creative","Cool","Strong","Powerfull"]
var userName = prompt("name")

var randomCalc = Math.floor(Math.random()*tarif.length);
var join = tarif[randomCalc]
var userCap = userName.slice(0,1).toUpperCase()
var restname = userName.slice(1).toLowerCase()
console.log(userCap)
var restName = userName.slice(1)
var result = userCap+ restName +" "+join;
document.getElementById("myName").innerHTML = result;  
 

