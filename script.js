const email = document.getElementById("input-email")
const pass = document.getElementById("input-pass")
const submit = document.getElementById("submit")

submit.addEventListener("click", () => {
    alert("Email: " + email.value + "\nPassword: " + pass.value);
});