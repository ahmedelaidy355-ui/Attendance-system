const collegeSubjects = {

    "Computer Science": [
        "Structural Programming",
        "Discrete Mathematics",
        "Physics",
        "Introduction to Computer Science",
        "English",
        "General culture",
        "QUALITY MANAGEMENT",
        "MATH 0"
    ],

    "Engineering": [
        "Math 1",
        "Engineering Chemistry",
        "Report Writing",
        "Engineering Drawing",
        "Vibration and waves",
        "Statics",
    ],

    "Business": [
        "Microeconomics",
        "General Culture",
        "European Language",
        "Principles of Management",
        "Principles of Accounting",
        "Information Technology",
    ],

    "Pharmacy": [
        "Pharmacy orientation",
        "Medical terminology",
        "Medical plants",
        "Mathematics",
        "Analytical Chemistry",
        "Organic Chemistry",
        "Cell Biology",
        "English",
        "Human Rights & Flighting Corruption",
    ]

};
function openModal(collegeName) {

    document.getElementById("collegeTitle").innerText = collegeName;

    let subjects = collegeSubjects[collegeName];

    let subjectsList = document.getElementById("subjectsList");

    subjectsList.innerHTML = "";

    subjects.forEach(function(subject) {

        let button = document.createElement("button");

        button.innerText = subject;

        button.onclick = function() {
            selectSubject(subject);
        };

        subjectsList.appendChild(button);

    });

    document.getElementById("subjectsModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("subjectsModal").style.display = "none";
}

function selectSubject(subjectName) {

    document.getElementById("subjectTitle").innerText = subjectName;

    document.getElementById("subjectsModal").style.display = "none";

    document.getElementById("attendanceModal").style.display = "flex";
}

function closeAttendance() {
    document.getElementById("attendanceModal").style.display = "none";
}

function submitAttendance() {

    let studentID = document.getElementById("studentID").value.trim();

    let code = document.getElementById("attendanceCode").value.trim();

    let result = document.getElementById("attendanceResult");

    result.className = "attendance-result";

    if (studentID === "" || code === "") {

        result.innerHTML = `
            <span class="result-icon">⚠️</span>
            Please fill in all fields!
        `;

        result.classList.add("error");

    }

    else if (code === "1234") {

       result.innerHTML = `
    <span class="result-icon">✓</span>
    <br>
    Attendance Recorded Successfully!
    <br>
    Student ID: ${studentID}
    <br>
    Subject: ${document.getElementById("subjectTitle").textContent}
`;

        result.classList.add("success");

    }

    else {

        result.innerHTML = `
            <span class="result-icon">✕</span>
            Invalid Attendance Code!
        `;

        result.classList.add("error");

    }
}