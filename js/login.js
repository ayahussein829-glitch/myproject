var userEmail = document.querySelector(".email");
var userPassword = document.querySelector(".password");
var btn = document.querySelector(".btn");
var incorrectMsg = document.getElementById("incorrect");
var userList = [];

if (localStorage.getItem("userForm") != null) {

    userList = JSON.parse(localStorage.getItem("userForm"))
}

btn.addEventListener("click", function () {

    var email = userEmail.value.trim();
    var password = userPassword.value.trim();

    if (email === "" || password === "") {

        incorrectMsg.textContent = "All inputs is required"
        incorrectMsg.style.color = "#a72938ff"
        return;
    }

    var currentUser = userList.find(function (e) {

        return e.email === email && e.password === password
    })
    if (currentUser) {
        localStorage.setItem("loggUser", JSON.stringify(currentUser.name))
        window.location.href = "home.html";
    }
    else {
        incorrectMsg.textContent = "incorrect email or password"
        incorrectMsg.style.color = "#a72938ff"
    }
});





