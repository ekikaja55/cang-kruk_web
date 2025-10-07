let signInBtn = null;
let signUpBtn = null;
let formsContainer = null;
let signInForm = null;
let signUpForm = null;

document.addEventListener("DOMContentLoaded", () => {
  signInBtn = document.getElementById("signin-btn");
  signUpBtn = document.getElementById("signup-btn");
  formsContainer = document.querySelector(".auth-forms-container");
  signInForm = document.getElementById("signin-form");
  signUpForm = document.getElementById("signup-form");

  bindAuthEvents();

  setActiveTab("signin");
});

function bindAuthEvents() {
  if (signInBtn) {
    signInBtn.addEventListener("click", () => {
      setActiveTab("signin");
    });
  }

  if (signUpBtn) {
    signUpBtn.addEventListener("click", () => {
      setActiveTab("signup");
    });
  }

  if (signInForm) {
    signInForm.addEventListener("submit", handleSignIn);
  }

  if (signUpForm) {
    signUpForm.addEventListener("submit", handleSignUp);
  }
}

function setActiveTab(tab) {
  if (tab === "signin") {
    if (signInBtn) signInBtn.classList.add("active");
    if (signUpBtn) signUpBtn.classList.remove("active");
    if (formsContainer) formsContainer.classList.remove("show-signup");
  } else if (tab === "signup") {
    if (signInBtn) signInBtn.classList.remove("active");
    if (signUpBtn) signUpBtn.classList.add("active");
    if (formsContainer) formsContainer.classList.add("show-signup");
  }
}

function handleSignIn(e) {
  e.preventDefault();
  const email = document.getElementById("signin-email").value;
  const password = document.getElementById("signin-password").value;
  const remember = document.getElementById("remember-me").checked;

  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  console.log("Sign In Data:", {
    email,
    password,
    remember,
  });

  alert("Sign In Berhasil ( Hanya Prototype )");
}

function handleSignUp(e) {
  e.preventDefault();

  const username = document.getElementById("signup-username").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById(
    "signup-confirm-password"
  ).value;
  const terms = document.getElementById("accept-terms").checked;

  if (!username || !email || !password || !confirmPassword) {
    alert("Please fill in all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (!terms) {
    alert("Please accept the terms and conditions");
    return;
  }

  alert("Sign Up Berhasil ( Hanya Prototype )");
}

function handleSocialLogin(provider) {
  console.log(`Social login with: ${provider}`);
  alert(`${provider} hanya prototype`);
}

if (typeof window !== "undefined") {
  window.handleSocialLogin = handleSocialLogin;
}
