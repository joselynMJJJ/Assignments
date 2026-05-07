const form = document.getElementById('student-form');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const courseInput = document.getElementById('course');
const imageInput = document.getElementById('image');
const missingInput = document.getElementById('missing');
const messageEl = document.getElementById('message');
const studentListEl = document.getElementById('student-list');
const storageKey = 'studentAssignmentTracker';

let students = JSON.parse(localStorage.getItem(storageKey) || '[]');
let imageData = null;

// Sample college students with study images
const sampleStudents = [
  {
    name: "Emmanuel",
    age: 20,
    course: "Computer Science",
    missing: "Database Design Project, Algorithm Assignment #5, Web Development Midterm Reset",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
  },
  {
    name: "Joselyn",
    age: 19,
    course: "Business Administration",
    missing: "Financial Analysis Report, Marketing Strategy Paper, Statistics Homework",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
  },
  {
    name: "Darius",
    age: 21,
    course: "Engineering",
    missing: "Thermodynamics Problem Set, Circuit Analysis Lab Report, CAD Design Project",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
  },
  {
    name: "Anna",
    age: 20,
    course: "Psychology",
    missing: "Research Paper on Cognitive Behavior, Literature Review, Experiment Data Analysis",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
  }
];

function showMessage(text, type = 'info') {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
  setTimeout(() => {
    messageEl.textContent = '';
    messageEl.className = 'message';
  }, 3500);
}

function loadSampleStudents() {
  if (students.length === 0) {
    students = [...sampleStudents];
    saveStudents();
    renderStudents();
    showMessage('✓ Sample students loaded! These are example college students with study assignments.', 'success');
  } else {
    showMessage('You already have students in your tracker. Clear them first to load examples.', 'error');
  }
}

function renderStudents() {
  studentListEl.innerHTML = '';

  if (!students.length) {
    studentListEl.innerHTML = '<li class="empty">No students tracked yet. Add one to get started!</li>';
    return;
  }

  students.forEach((student, index) => {
    const item = document.createElement('li');
    item.className = 'student-item';
    const imageHtml = student.image 
      ? `<img src="${student.image}" alt="${student.name}" class="student-image" />` 
      : '<div class="student-image placeholder">📷</div>';
    
    item.innerHTML = `
      <div class="student-content">
        ${imageHtml}
        <div class="student-info">
          <h3>${student.name}</h3>
          <p class="details">Age: <strong>${student.age}</strong> | Course: <strong>${student.course}</strong></p>
          <div class="assignments">
            <strong>Missing Assignments:</strong>
            <p>${student.missing}</p>
          </div>
          <button type="button" data-index="${index}" class="remove-btn">Remove</button>
        </div>
      </div>
    `;

    const button = item.querySelector('button');
    button.addEventListener('click', () => {
      students.splice(index, 1);
      saveStudents();
      renderStudents();
      showMessage('Student removed from the tracker.', 'success');
    });

    studentListEl.appendChild(item);
  });
}

function saveStudents() {
  localStorage.setItem(storageKey, JSON.stringify(students));
}

imageInput.addEventListener('change', event => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => {
      imageData = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const age = Number(ageInput.value);
  const course = courseInput.value.trim();
  const missing = missingInput.value.trim();

  if (!name || !course || !missing || Number.isNaN(age)) {
    showMessage('Please complete every field.', 'error');
    return;
  }

  if (age < 18 || age > 22) {
    showMessage('Only students aged 18-22 can be tracked here.', 'error');
    return;
  }

  students.push({ name, age, course, missing, image: imageData });
  saveStudents();
  renderStudents();
  form.reset();
  ageInput.value = '';
  imageData = null;
  imageInput.value = '';
  showMessage('✓ Student added to the tracker!', 'success');
});

// Load sample students on first visit
if (!localStorage.getItem(storageKey) || students.length === 0) {
  students = [...sampleStudents];
  saveStudents();
}

renderStudents();
