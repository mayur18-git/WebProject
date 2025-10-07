function checkLogin() {
  let u = document.getElementById("username").value.trim();
  let p = document.getElementById("password").value.trim();

  if (u === "" || p === "") {
    alert("Both fields are required!");
    return false;
  }

  if (u === "" && p === "") {
    alert("Login successful!");
    return true;
  }

  alert("Invalid details.");
  return false;
}