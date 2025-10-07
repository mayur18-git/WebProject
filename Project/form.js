function validateForm() {
  let name = document.getElementById("name").value.trim();
  let city = document.getElementById("city").value.trim();
  let dob = document.getElementById("dob").value;
  let age = document.getElementById("age").value.trim();
  let hobby1 = document.getElementById("hobby1").value.trim();
  let hobby2 = document.getElementById("hobby2").value.trim();
  let gender = document.getElementById("gender").value;
  let errorDiv = document.getElementById("error");
  let outputDiv = document.getElementById("output");

  let errors = [];

  if (name === "") errors.push("Please enter your name.");
  if (city === "") errors.push("Please enter the city name.");
  if (dob === "") {
    errors.push("Date of Birth is missing.");
  } else {
    let dobDate = new Date(dob);
    let today = new Date();
    if (dobDate > today) errors.push("Date of Birth cannot be in the future.");
  }
  if (age === "") {
    errors.push("Age is missing.");
  } else if (isNaN(age) || age <= 0) {
    errors.push("Please enter a valid age.");
  }
  if (hobby1 === "") errors.push("Please enter hobby 1.");
  if (hobby2 === "") errors.push("Please enter hobby 2.");
  if (gender === "") errors.push("Please select your gender.");

  if (errors.length > 0) {
    errorDiv.innerHTML = errors.join("<br>");
    errorDiv.style.color = "red";
    outputDiv.innerHTML = "";
    return;
  }

  errorDiv.innerHTML = "";

  let output = `
    <h3>Entered Details:</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>City:</strong> ${city}</p>
    <p><strong>Date of Birth:</strong> ${dob}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Hobbies:</strong> ${hobby1}, ${hobby2}</p>
    <p><strong>Gender:</strong> ${gender}</p>
  `;

  outputDiv.innerHTML = output;
  outputDiv.style.color = "green";
}
