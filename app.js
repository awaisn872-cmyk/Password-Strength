
let password = document.getElementById("password");
let message = document.getElementById("message");
let strength = document.getElementById("strength");
let button = document.querySelector("button");

button.addEventListener("click", function (e) {
    e.preventDefault(); 

    if (password.value.length === 0) {
        message.style.display = "block";
        strength.innerHTML = "Empty";
        strength.style.color = "gray";
        return;
    }

    message.style.display = "block";

    if (password.value.length < 4) {
        strength.innerHTML = "Weak";
        strength.style.color = "red";
    } 
    else if (password.value.length < 8) {
        strength.innerHTML = "Medium";
        strength.style.color = "orange";
    } 
    else {
        strength.innerHTML = "Strong";
        strength.style.color = "green";
    }
});

