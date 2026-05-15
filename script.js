const loginForm =
document.getElementById("loginForm");

const message =
document.getElementById("message");

const themeToggle =
document.getElementById("themeToggle");

const body = document.body;

/* THEME TOGGLE */

if(localStorage.getItem("theme") === "light"){

    body.classList.add("light");

    themeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener("click",() => {

    body.classList.toggle("light");

    if(body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';
    }

    else{

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

});


/* LOGIN VALIDATION */

loginForm.addEventListener("submit",function(e){

    e.preventDefault();

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    const remember =
    document.getElementById("remember").checked;


    /* EMAIL VALIDATION */

    if(!email.includes("@") || !email.includes(".")){

        message.style.color = "#ef4444";

        message.innerText =
        "Please enter a valid email address.";

        return;
    }


    /* PASSWORD VALIDATION */

    if(password.length < 6){

        message.style.color = "#ef4444";

        message.innerText =
        "Password must contain at least 6 characters.";

        return;
    }


    /* SUCCESS */

    message.style.color = "#22c55e";

    message.innerText =
    "Login Successful! Redirecting...";


    const username =
    email.split("@")[0];


    /* SAVE USER */

    localStorage.setItem(
    "techverseUser",
    username
);


    /* DEMO REDIRECT */

    setTimeout(() => {

    window.location.href = "dashboard.html";

},1500);

});