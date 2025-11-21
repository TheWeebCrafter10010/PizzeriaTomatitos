const username = localStorage.getItem("session_user");
const loginLi = document.getElementById("login");

function Logeado(){
    
    if (username && username.trim() !== "") {
        
        loginLi.querySelector("a").textContent = username;
        loginLi.querySelector("a").href = "about.html"; //De momento
    } else {       
        loginLi.querySelector("a").textContent = "Login";
        loginLi.querySelector("a").href = "login.html";
    }

}
document.addEventListener("DOMContentLoaded", () => {
    Logeado();
});
