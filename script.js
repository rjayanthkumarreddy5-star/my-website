let students = [];
let editIndex = null;

const studentForm = document.getElementById('student-form');
const studentTable = document.getElementById('student-table').getElementsByTagName('tbody')[0];

// Display students
function displayStudents() {
    studentTable.innerHTML = '';
    students.forEach((student, index) => {
        const row = studentTable.insertRow();
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;
    });
}

// Add student
studentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newStudent = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        course: document.getElementById('course').value
    };
    if (editIndex !== null) {
        students[editIndex] = newStudent;
        editIndex = null;
    } else {
        students.push(newStudent);
    }
    displayStudents();
    studentForm.reset();
});

// Edit student
function editStudent(index) {
    const student = students[index];
    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    document.getElementById('course').value = student.course;
    editIndex = index;
}

// Delete student
function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}