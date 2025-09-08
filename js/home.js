
var welcome = document.getElementById("welcom");


var username = localStorage.getItem("loggUser");


if(username){
    welcome.textContent = "Welcome, " + username + "!";
} else {
    welcome.textContent = "Welcome!";
}