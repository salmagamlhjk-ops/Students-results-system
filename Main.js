class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.#name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    validateNumber(value, fieldName) {
        if (value === "" || value === null || value === undefined) {
            throw new Error(`من فضلك أدخل ${fieldName}`);
        }

        const number = Number(value);

        if (!Number.isFinite(number)) {
            throw new Error(`${fieldName} يجب أن تكون رقمًا`);
        }

        if (number < 0 || number > 100) {
            throw new Error(`${fieldName} يجب أن تكون من 0 إلى 100`);
        }

        return number;
    }

    set grade1(value) {
        this.#grade1 = this.validateNumber(value, "درجة المادة الأولى");
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        this.#grade2 = this.validateNumber(value, "درجة المادة الثانية");
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        this.#grade3 = this.validateNumber(value, "درجة المادة الثالثة");
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        this.#attendance = this.validateNumber(value, "نسبة الحضور");
    }

    get attendance() {
        return this.#attendance;
    }

    get name() {
        return this.#name;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// Array to store students
const studentsList = [];

// Get elements from HTML
const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// Protect text before displaying it
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return entities[char];
    });
}

// Display students
function displayStudents() {
    if (studentsList.length === 0) {
        studentsBox.innerHTML = "لم يتم إضافة طلاب بعد.";
        return;
    }

    studentsBox.innerHTML = studentsList.map((student, index) => `
        <div class="student-card">
            <h5>${index + 1} - ${escapeHTML(student.name)}</h5>
            <p>المادة الأولى: ${student.grade1}</p>
            <p>المادة الثانية: ${student.grade2}</p>
            <p>المادة الثالثة: ${student.grade3}</p>
            <p>الحضور: ${student.attendance}%</p>
            <p><strong>المتوسط: ${student.average.toFixed(2)}</strong></p>
        </div>
    `).join("");
}

// Add student button
addStudentBtn.onclick = function () {
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    try {
        const name = studentNameInput.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            name,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);

        displayStudents();

        studentNameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

        reportBox.innerHTML = "تمت إضافة الطالب بنجاح. يمكنك تفعيل لجنة الرأفة.";

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

// Mercy Committee
mercyBtn.onclick = function () {
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    // Filter students with average from 40 to 49
    const strugglingStudents = studentsList.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    // Map: add 5 mercy marks
    const mercyResults = strugglingStudents.map(student => ({
        name: student.name,
        oldAverage: student.average,
        newAverage: student.average + 5
    }));

    // Reduce: calculate total after mercy
    const totalAfterMercy = mercyResults.reduce((total, student) =>
        total + student.newAverage, 0
    );

    // Calculate general average
    const generalAverage = mercyResults.length > 0
        ? totalAfterMercy / mercyResults.length
        : 0;

    // Display report
    if (mercyResults.length === 0) {
        reportBox.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون بين 40 و49.
            </div>
        `;
        return;
    }

    reportBox.innerHTML = `
        <div class="alert alert-success">
            <h5>تقرير لجنة الرأفة</h5>
            <p>عدد الطلاب المتعثرين: ${mercyResults.length}</p>
            <p>المتوسط العام بعد الرأفة:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>
        </div>

        ${mercyResults.map(student => `
            <div class="report-student">
                <strong>${escapeHTML(student.name)}</strong>
                <p>المتوسط قبل الرأفة: ${student.oldAverage.toFixed(2)}</p>
                <p>المتوسط بعد الرأفة: ${student.newAverage.toFixed(2)}</p>
            </div>
        `).join("")}
    `;
};