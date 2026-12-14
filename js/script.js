// 1. DOM ELEMENTS
const courseList = document.querySelector("#course-list");

// 2. DATA AND CONSTANTS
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
  return courses.find(
    course => course.name.toLowerCase() === name.toLowerCase()
  );
}

function getPassingCourses() {
  return courses.filter(course => course.score >= PASSING_SCORE);
}
function getTotalCredits() {
  return courses.reduce((total, course) => total + course.credits, 0);
}
function calculateGPA(courseList) {
  // Handle an empty course list
  if (courseList.length === 0) {
    return 0;
  }

  // Calculate the sum of score × credits
  const weightedTotal = courseList.reduce((total, course) => {
    return total + (course.score * course.credits);
  }, 0);

  // Reuse our previous function to calculate total credits
  const totalCredits = getTotalCredits(courseList);

  // Calculate and return the weighted average
  return weightedTotal / totalCredits;
}

// 4. STARTUP
for (let i = 0; i < courses.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${i + 1}. ${formatCourse(courses[i])}`;
  courseList.append(li);
}

// 5. TEMPORARY TESTS (delete later)
// Found, with different capitalisation
const testCourses = [
  { name: "Course A", credits: 3, score: 80 },
  { name: "Course B", credits: 1, score: 60 }
];

console.log("Test weighted average:", calculateGPA(testCourses));
console.log("Actual course average:", calculateGPA(courses));
console.log("Empty list:", calculateGPA([]));
const found = findCourse("web development");
console.log(found ? formatCourse(found) : "Course not found.");

// Not found
const missing = findCourse("Chemistry");
console.log(missing ? formatCourse(missing) : "Course not found.");

// Passing courses
const passingCourses = getPassingCourses();
console.log(passingCourses.map(formatCourse));
console.log("Passing count:", passingCourses.length);

// Original array is unchanged
console.log("Total courses:", courses.length);

// Total credits
console.log("Total credits:", getTotalCredits());