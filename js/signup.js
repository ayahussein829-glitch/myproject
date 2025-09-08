var userName = document.querySelector(".name");
var userEmail = document.querySelector(".email");
var userPassword = document.querySelector(".password");
var btn = document.querySelector(".btn");
var incorrectMsg = document.getElementById("incorrect");
var userList =[]

if(localStorage.getItem("userForm") !=null){
    userList = JSON.parse(localStorage.getItem("userForm"));
} 

function adduser(){
    var userInfo ={
        name:userName.value.trim(),
        email:userEmail.value.trim(),
        password:userPassword.value.trim(),

    }
    //1
    if (userInfo.name==="" || userInfo.email==="" || userInfo.password===""){

        incorrectMsg.textContent = "All inputs is required";
        incorrectMsg.style.color = "#a72938ff"
    }
    //2
    var emailExists = false;
    for( var i=0 ;i<userList.length ; i++){

        if (userList[i].email===userEmail.value){
            emailExists = true;
            break;
        }
    }
    
    if(emailExists){
        incorrectMsg.textContent ="email already exists";
        incorrectMsg.style.color ="#a72938ff"

        return;
    }

     //3
    userList.push(userInfo);
    localStorage.setItem("userForm",JSON.stringify(userList))
    console.log(userList);
    incorrectMsg.textContent ="Success";
        incorrectMsg.style.color ="green"
}
btn.addEventListener("click",adduser)
     

