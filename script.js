let selectedSize = null;

function setSize(size) {
    selectedSize = size;
    document.getElementById("smallBtn").classList.remove("selected");
    document.getElementById("mediumBtn").classList.remove("selected");
    if (size === "small") document.getElementById("smallBtn").classList.add("selected");
    else if (size === "medium") document.getElementById("mediumBtn").classList.add("selected");
}

function generatePassword() {
    let length = document.getElementById("length").value;
    if (selectedSize) {
        if (selectedSize === "small") length = 8;
        else if (selectedSize === "medium") length = 12;
        else if (selectedSize === "lengthy") length = 16;
    }

    const output = document.getElementById("password");
    const strength = document.getElementById("strength");

    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (document.getElementById("numbers").checked) characters += "0123456789";
    if (document.getElementById("symbols").checked) characters += "!@#$%^&*()_+";
    if (document.getElementById("lowercase").checked) characters += "abcdefghijklmnopqrstuvwxyz";
    if (document.getElementById("uppercase").checked) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let password = "";
    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    output.value = password;
    updateStrength(password);
}

function copyPassword() {
    const password = document.getElementById("password");
    password.select();
    document.execCommand("copy");
    alert("Password copied to clipboard!");
}

function updateStrength(password) {
    const strength = document.getElementById("strength");
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        strength.textContent = "Weak";
        strength.style.color = "red";
    } else if (score <= 3) {
        strength.textContent = "Medium";
        strength.style.color = "orange";
    } else {
        strength.textContent = "Strong";
        strength.style.color = "green";
    }
}