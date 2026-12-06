const welcomeBtn = 
document.getElementById("welcomeBtn");
const welcomeMsg = 
document.getElementById("welcomeMsg");
welcomeBtn.addEventListener("click",
    function () {
        if (welcomeMsg.textContent ==="") {
      welcomeMsg.textContent ="أهلاً بكِ في صفحة البحث عن لغة CSS!";
      welcomeMsg.classList.add("welcome-box");      
        }else{
            welcomeMsg.textContent = "";
            welcomeMsg.classList.remove("welcome-box");
        }
    }
)
const themeBtn = 
document.getElementById("themeBtn");
themeBtn.addEventListener("click",function() {
    if(document.body.style.backgroundColor === "rgb(30, 41, 59)"){
    document.body.style.backgroundColor = "#f4f7fb";
    document.body.style.color = "#000000";
    document.body.classList.remove("dark-mode");
}else{
    document.body.style.backgroundColor = "#1e293b";
    document.body.style.color = "#ffffff";
    document.body.classList.add("dark-mode");
}
});
