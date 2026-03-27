const btn = document.getElementById("btn");

function validate() {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailInput = document.getElementById("emailInput").value.trim();
  const phoneRegex = /^\d{11}$/;
  const phoneNum = document.getElementById("phoneInput").value.trim();
  const emailMessageError = document.getElementById("emailErrorMessage");
  const phoneMessageError = document.getElementById("phoneMessageError");

  let valid = true;

  if (emailRegex.test(emailInput)) {
    emailMessageError.textContent = "";
  } else {
    emailMessageError.textContent = "Enter A Valid Email";
    valid = false;
  }

  if (phoneRegex.test(phoneNum)) {
    phoneMessageError.textContent = "";
  } else {
    phoneMessageError.textContent = "Enter A Valid Number";
    valid = false;
  }

  if (valid) {
    phoneMessageError.textContent = "All data is valid ✅";
    valid = true;
  }
}

btn.addEventListener("click", validate);
