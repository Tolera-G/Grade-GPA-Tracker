// 1. DOM ELEMENTS
const courseList = document.querySelector("#course-list");

// 2. DATA
const courses = [
  {name: "Data Structures", credits: 5, score: 89},
  {name: "Algorithm", credits: 5, score: 77},
  {name: "Database", credits: 3, score: 788},
  {name: "Operating system", credits: 7, score: 90},
  {name: "Web-development", credits: 2, score: 80}
];
console.log(courses[0].name);

// 3. FUNCTIONS
function formatCourse(courses){
 `${course.name}: ${course.credits} credits, score ${course.score}`;
}
formatCourse(courses[0]);
console.log(formatCourse(courses[0]));

//4. STARTUP
for (let i = 0; i < courses.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${i + 1}. ${formatCourse(courses[0])}`;
  courseList.append(li);
}