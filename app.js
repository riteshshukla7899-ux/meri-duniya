
import { supabase } from "./supabase.js";

const welcome = document.getElementById("welcome");
const loginSection = document.getElementById("login");
const dashboard = document.getElementById("dashboard");

const message = document.getElementById("message");
const projectMessage = document.getElementById("projectMessage");
const projectsList = document.getElementById("projectsList");

function showDashboard() {
  welcome.hidden = true;
  loginSection.hidden = true;
  dashboard.hidden = false;
}

function showWelcome() {
  welcome.hidden = false;
  loginSection.hidden = true;
  dashboard.hidden = true;
}

window.showLogin = function () {
  welcome.hidden = true;
  loginSection.hidden = false;
  dashboard.hidden = true;
};

function getCredentials() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    message.textContent = "Email aur password bharo.";
    return null;
  }

  return { email, password };
}

// Registration
window.registerUser = async function () {
  const user = getCredentials();
  if (!user) return;

  message.textContent = "Account ban raha hai...";

  const { data, error } = await supabase.auth.signUp({
    email: user.email,
    password: user.password
  });

  if (error) {
    message.textContent = error.message;
    return;
  }

  message.textContent = data.session
    ? "Account created successfully!"
    : "Email check karo aur confirmation link kholo.";
};

// Login
window.loginUser = async function () {
  const user = getCredentials();
  if (!user) return;

  message.textContent = "Login ho raha hai...";

  const { error } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: user.password
  });

  if (error) {
    message.textContent = error.message;
    return;
  }

  showDashboard();
  await loadProjects();
};

// Logout
window.logoutUser = async function () {
  const { error } = await supabase.auth.signOut();

  if (error) {
    projectMessage.textContent = error.message;
    return;
  }

  showWelcome();
};

// Save project in cloud
window.saveProject = async function () {
  projectMessage.textContent = "Saving...";

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    projectMessage.textContent = "Please login first.";
    return;
  }

  const name =
    document.getElementById("projectName").value.trim();

  const description =
    document.getElementById("projectData").value.trim();

  if (!name || !description) {
    projectMessage.textContent =
      "Project name aur design description bharo.";
    return;
  }

  const { error } = await supabase
    .from("projects")
    .insert({
      user_id: user.id,
      name: name,
      project_data: { description: description }
    });

  if (error) {
    projectMessage.textContent = error.message;
    return;
  }

  projectMessage.textContent = "Project cloud mein save ho gaya!";

  document.getElementById("projectName").value = "";
  document.getElementById("projectData").value = "";

  await loadProjects();
};

// Load user's own projects
window.loadProjects = async function () {
  projectsList.innerHTML = "Loading projects...";

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    projectsList.textContent = "Please login first.";
    return;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    projectsList.textContent = error.message;
    return;
  }

  projectsList.innerHTML = "";

  if (!data || data.length === 0) {
    projectsList.textContent = "Abhi koi saved project nahi hai.";
    return;
  }

  data.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent =
      project.project_data.description || "";

    const date = document.createElement("small");
    date.textContent =
      new Date(project.created_at).toLocaleString();

    card.append(title, description, date);
    projectsList.appendChild(card);
  });
};

// Check existing session
supabase.auth.onAuthStateChange((event, session) => {
  if (session) {
    showDashboard();
  } else {
    showWelcome();
  }
})
  ;window.addEventListener("error", function(event) {
  alert("JavaScript Error: " + event.message);
});

console.log("Meri Duniya JS Loaded");

window.addEventListener("DOMContentLoaded", () => {
  console.log("Page Loaded");
});
window.showLogin = showLogin;
window.loginUser = loginUser;
alert("Meri Duniya JavaScript Loaded!");
