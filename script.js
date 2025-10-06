const courses = [
  { id: 1, title: "HTML Basics", description: "Learn HTML.", lessons: ["Intro", "Tags", "Forms"] },
  { id: 2, title: "CSS Styling", description: "Learn CSS.", lessons: ["Selectors", "Flexbox", "Grid"] },
  { id: 3, title: "JavaScript Essentials", description: "Learn JS.", lessons: ["Variables", "DOM", "Events"] }
];

let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  window.location.href = "index.html"; // redirect if not logged in
}

const courseListEl = document.getElementById("course-list");
const courseDetailsEl = document.getElementById("course-details");
const courseTitleEl = document.getElementById("course-title");
const courseDescriptionEl = document.getElementById("course-description");
const courseLessonsEl = document.getElementById("course-lessons");
const completeBtn = document.getElementById("complete-btn");

function renderCourses() {
  courseListEl.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <p>Status: ${currentUser.completedCourses.includes(course.id) ? "✅ Completed" : "In Progress"}</p>
    `;
    card.onclick = () => showCourseDetails(course.id);
    courseListEl.appendChild(card);
  });
}

function showCourseDetails(id) {
  const course = courses.find(c => c.id === id);
  courseListEl.classList.add("hidden");
  courseDetailsEl.classList.remove("hidden");

  courseTitleEl.textContent = course.title;
  courseDescriptionEl.textContent = course.description;
  courseLessonsEl.innerHTML = course.lessons.map(l => `<li>${l}</li>`).join("");

  completeBtn.onclick = () => markCompleted(course.id);
}

function markCompleted(id) {
  if (!currentUser.completedCourses.includes(id)) {
    currentUser.completedCourses.push(id);

    // update in users list
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users = users.map(u => u.username === currentUser.username ? currentUser : u);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    alert("Course marked as completed!");
  }
  goBack();
}

function goBack() {
  courseDetailsEl.classList.add("hidden");
  courseListEl.classList.remove("hidden");
  renderCourses();
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// Initial load
renderCourses();
