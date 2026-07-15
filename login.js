function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username==="admin" && password==="12345"){
       window.location.href="dashboard.html";
    }
    else{
        alert("Invalid Username or Password");
    }

}
function showPassword(){

    let password = document.getElementById("password");

    if(password.type === "password"){

        password.type = "text";

    }else{

        password.type = "password";

    }

}