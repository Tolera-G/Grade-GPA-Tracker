// 1. DOM ELEMENTS
const courseListElement = document.querySelector("#course-list");
const totalCreditsElement = document.querySelector("#total-credits");
const gpaElement = document.querySelector("#gpa");
const sortSelect = document.querySelector("#sort-select");
const searchInput = document.querySelector("#search");
const noResultsElement = document.querySelector("#no-results");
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
function getTotalCredits(courseList) {
  return courseList.reduce(
    (total, course) => total + course.credits,
    0
  );
}
function calculateGPA(courseList) {
  if (courseList.length === 0) {
    return 0;
  }

  const weightedTotal = courseList.reduce((total, course) => {
    return total + (course.score * course.credits);
  }, 0);

  const totalCredits = getTotalCredits(courseList);

  return weightedTotal / totalCredits;
}
function sortCourses(courseList, sortBy) {
  const sortedCourses = courseList.slice();

  if (sortBy === "score-high") {
    sortedCourses.sort((a, b) => b.score - a.score);
  } else if (sortBy === "score-low") {
    sortedCourses.sort((a, b) => a.score - b.score);
  }

  return sortedCourses;
}
function showSummary() {
  const totalCredits = getTotalCredits(courses);
  const gpa = calculateGPA(courses);

  totalCreditsElement.textContent = totalCredits;
  gpaElement.textContent = gpa.toFixed(2);
}
function render(list) {
  // Clear all existing course elements
  courseListElement.replaceChildren();

  // Display each course
  for (let i = 0; i < list.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${formatCourse(list[i])}`;
    courseListElement.append(li);
  }
}



// 4. STARTUP

showSummary();
render(courses);

searchInput.addEventListener("input", function(event) {
  const searchText = event.target.value.toLowerCase();

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchText)
  );

  render(filteredCourses);

  if (filteredCourses.length === 0) {
    noResultsElement.textContent = "No courses found";
  } else {
    noResultsElement.textContent = "";
  }
});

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
console.log("Total credits:", getTotalCredits(courses));
// Sort courses by score
const highToLow = sortCourses(courses, "score-high");
const lowToHigh = sortCourses(courses, "score-low");
const defaultOrder = sortCourses(courses, "default");

console.log("High to low:", highToLow.map(course => course.score));
console.log("Low to high:", lowToHigh.map(course => course.score));
console.log("Default order:", defaultOrder.map(course => course.score));
render(courses);
render(courses);