// Dark Mode Toggle
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

// Form Validation
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        formMsg.style.color = "red";
        formMsg.innerText = "Please fill all fields!";
    }
    else if(!email.includes("@")){
        formMsg.style.color = "red";
        formMsg.innerText = "Please enter a valid email!";
    }
    else{
        formMsg.style.color = "green";
        formMsg.innerText = "Message sent successfully!";
        form.reset();
    }
});