function validateRegister() {
let user = document.getElementById("username").value;
let email = document.getElementById("email").value;
let pass = document.getElementById("password").value;
if (user.length < 3) {
alert("Username must be at least 3 characters");
return false;
}
if (pass.length < 6) {
alert("Password must be at least 6 characters");
return false;
}
alert("Registration Successful!");
return true;
}
function validateLogin() {
let email = document.getElementById("loginEmail").value;
let pass = document.getElementById("loginPassword").value;
if (email === "" || pass === "") {
alert("Please fill all fields!");
return false;
}
alert("Login Successful!");
return true;
}