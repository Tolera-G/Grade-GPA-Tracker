// ===== 1. DOM ELEMENTS =====
const courseListElement = document.querySelector("#course-list");
const totalCreditsElement = document.querySelector("#total-credits");
const gpaElement = document.querySelector("#gpa");
const sortSelect = document.querySelector("#sort-select");
const searchInput = document.querySelector("#search");
const noResultsElement = document.querySelector("#no-results");
const passingOnlyCheckbox = document.querySelector("#passing-only");

const exportButton = document.querySelector("#export-btn");
const jsonOutput = document.querySelector("#json-output");

// ===== 2. DATA AND CONSTANTS =====
const PASSING_SCORE = 50;

let courses = [
  { name: "Data Structures", credits: 5, score: 89 },
  { name: "Algorithm", credits: 5, score: 77 },
  { name: "Database", credits: 3, score: 78 },
  { name: "Operating System", credits: 7, score: 90 },
  { name: "Web Development", credits: 2, score: 80 }
];

// ===== 3. FUNCTIONS =====
function formatCourse({ name, credits, score }) {
  return `${name ?? "Unnamed course"}: ${credits ?? 0} credits, score ${score ?? "No score"}`;
}

function findCourse(name) {
  return courses.find(
    course => (course.name ?? "").toLowerCase() === name.toLowerCase()
  );
}

function getPassingCourses() {
  return courses.filter(course => course.score >= PASSING_SCORE);
}
function hasScore(course) {
  return typeof course.score === "number" && !Number.isNaN(course.score);
}
function getTotalCredits(courseList) {
  return courseList.reduce((total, { credits }) => total + (credits ?? 0), 0);
}

function calculateGPA(courseList) {
  const graded = courseList.filter(hasScore);
  const gradedCredits = getTotalCredits(graded);

  if (gradedCredits === 0) {
    return 0;
  }

  const weightedTotal = graded.reduce(
    (total, course) => total + course.score * (course.credits ?? 0),
    0
  );

  return weightedTotal / gradedCredits;
}

  const weightedTotal = courseList.reduce(
    (total, course) => total + course.score * course.credits,
    0
  );

  return weightedTotal / getTotalCredits(courseList);
}

function sortCourses(courseList, sortBy) {
  const sortedCourses = [...courseList]; // copy, so the original is untouched

  if (sortBy === "score-high") {
    sortedCourses.sort((a, b) => b.score - a.score);
  } else if (sortBy === "score-low") {
    sortedCourses.sort((a, b) => a.score - b.score);
  }

  return sortedCourses;
}

function showSummary() {
  totalCreditsElement.textContent = getTotalCredits(courses);
  gpaElement.textContent = calculateGPA(courses).toFixed(2);
}
function updateScore(name, newScore) {
  courses = courses.map(course =>
    course.name === name ? { ...course, score: newScore } : course
  );
  showSummary();
  updateView();
}

function render(list) {
  courseListElement.replaceChildren();

  for (let i = 0; i < list.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${formatCourse(list[i])}`;
    courseListElement.append(li);
  }

  noResultsElement.textContent = list.length === 0 ? "No courses found" : "";
}

function updateView() {
  const searchText = searchInput.value.toLowerCase().trim();
  const sortBy = sortSelect.value;

const passingOnly = passingOnlyCheckbox.checked;

  const filtered = courses.filter(course =>
        (course.name ?? "").toLowerCase().includes(searchText) &&
    (!passingOnly || course.score >= PASSING_SCORE)
  );

  render(sortCourses(filtered, sortBy));
}

// ===== 4. EVENT LISTENERS =====
searchInput.addEventListener("input", updateView);
sortSelect.addEventListener("change", updateView);
passingOnlyCheckbox.addEventListener("change", updateView);

exportButton.addEventListener("click", () => {
  jsonOutput.textContent = JSON.stringify(courses, null, 2);
  jsonOutput.hidden = false;
});

// ===== 5. STARTUP =====
showSummary();
updateView();