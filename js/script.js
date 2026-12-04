// 1. DOM ELEMENTS
const courseList = document.querySelector("#course-list");

// 2. DATA
const courses = [
  "Data Structures",
  "Algorithms",
  "Databases",
  "Operating Systems",
  "Web Development"
];

// 3. FUNCTIONS
// (none yet)

// 4. STARTUP
for (let i = 0; i < courses.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${i + 1}. ${courses[i]}`;
  courseList.append(li);
}