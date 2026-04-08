const form = document.getElementById("contactForm");
const successBox = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let captcha = grecaptcha.getResponse();

    if(captcha.length == 0){

        alert("Please verify captcha");

        return;
    }

    form.style.display = "none";

    successBox.style.display = "block";

});