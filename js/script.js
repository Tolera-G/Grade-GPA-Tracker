// 1. DOM ELEMENTS
const courseList = document.querySelector("#course-list");

// 2. DATA
const courses = [
  { name: "Data Structures", credits: 5, score: 89 },
  { name: "Algorithm", credits: 5, score: 77 },
  { name: "Database", credits: 3, score: 78 },
  { name: "Operating System", credits: 7, score: 90 },
  { name: "Web Development", credits: 2, score: 80 }
];
const PASSING_SCORE = 50;

// 3. FUNCTIONS
function formatCourse(course) {
  return `${course.name}: ${course.credits} credits, score ${course.score}`;
}
function findCourse(name) {
  return courses.find(course =>
    course.name.toLowerCase() === name.toLowerCase()
  );
}
function getPassingCourses() {
  return courses.filter(course => course.score >= PASSING_SCORE);
};
const passingCourses = getPassingCourses();

console.log(passingCourses);
console.log(passingCourses.length);

const result = findCourse("Chemistry");

if (result) {
  console.log(formatCourse(result));
} else {
  console.log("Course not found.");
}
// 4. STARTUP
for (let i = 0; i < courses.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${i + 1}. ${formatCourse(courses[i])}`;
  courseList.append(li);
}