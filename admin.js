// ====== EXISTING DATA (Students, Faculty, Courses) ======
let students = [
    {name:"Rahul", roll:"CS2025001", course:"B.Tech CSE", result:"PASS"},
    {name:"Anjali", roll:"CS2025002", course:"B.Tech CSE", result:"PASS"},
    {name:"Riya", roll:"CS2025003", course:"BCA", result:"FAIL"}
];

let faculty = [
    {name:"Dr. Sharma", subject:"DBMS"},
    {name:"Ms. Neha", subject:"Java"}
];

let courses = [
    "B.Tech CSE",
    "BCA",
    "MCA"
];

// ====== LIST MANAGEMENT (same as before) ======
function loadStudents() {
    let rows = "";
    students.forEach((s, i)=>{
        rows += `<tr>
                    <td>${s.name}</td>
                    <td>${s.roll}</td>
                    <td><button onclick="deleteStudent(${i})">Delete</button>
                        <button onclick="downloadIdCard(${i})">ID Card PDF</button>
                    </td>
                </tr>`;
    });
    document.getElementById("student-table").innerHTML = rows;
}

function addStudent() {
    let name = prompt("Enter student name:");
    let roll = prompt("Enter roll no:");
    let course = prompt("Enter course:");
    if(name && roll){
        students.push({name, roll, course: course || "Not Set", result:"PASS"});
        loadStudents();
        // dashboard update if open
        if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
    }
}

function deleteStudent(i) {
    students.splice(i,1);
    loadStudents();
    if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
}

function loadFaculty() {
    let rows = "";
    faculty.forEach((f, i)=>{
        rows += `<tr>
                    <td>${f.name}</td>
                    <td>${f.subject}</td>
                    <td><button onclick="deleteFaculty(${i})">Delete</button></td>
                 </tr>`;
    });
    document.getElementById("faculty-table").innerHTML = rows;
}

function addFaculty() {
    let name = prompt("Enter faculty name:");
    let subject = prompt("Enter subject:");
    if(name && subject){
        faculty.push({name, subject});
        loadFaculty();
        if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
    }
}

function deleteFaculty(i) {
    faculty.splice(i,1);
    loadFaculty();
    if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
}

function loadCourses() {
    let rows = "";
    courses.forEach((c,i)=>{
        rows += `<tr>
                    <td>${c}</td>
                    <td><button onclick="deleteCourse(${i})">Delete</button></td>
                </tr>`;
    });
    document.getElementById("course-table").innerHTML = rows;
}

function addCourse() {
    let course = prompt("Enter course name:");
    if(course){
        courses.push(course);
        loadCourses();
        if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
    }
}

function deleteCourse(i) {
    courses.splice(i,1);
    loadCourses();
    if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
}

// ====== DASHBOARD ANALYTICS (CARDS + CHARTS) ======
let courseChartInstance = null;
let resultChartInstance = null;

function initDashboardAnalytics() {
    // Safety: agar dashboard pe nahi ho, to skip
    const totalStudentsEl = document.getElementById("card-total-students");
    if(!totalStudentsEl) return;

    // 1) Summary cards
    const totalStudents = students.length;
    const totalFaculty = faculty.length;
    const totalCourses = courses.length;

    let pass = 0, fail = 0;
    students.forEach(s=>{
        if((s.result || "").toUpperCase() === "FAIL") fail++;
        else pass++;
    });
    const passPercent = totalStudents ? Math.round((pass / totalStudents) * 100) : 0;

    document.getElementById("card-total-students").textContent = totalStudents;
    document.getElementById("card-total-faculty").textContent = totalFaculty;
    document.getElementById("card-total-courses").textContent = totalCourses;
    document.getElementById("card-pass-percent").textContent = passPercent + "%";

    // 2) Students per Course chart (bar)
    const courseCountMap = {};
    students.forEach(s=>{
        const c = s.course || "Other";
        courseCountMap[c] = (courseCountMap[c] || 0) + 1;
    });

    const courseLabels = Object.keys(courseCountMap);
    const courseValues = Object.values(courseCountMap);

    const courseCtx = document.getElementById("courseChart");
    if(courseCtx){
        if(courseChartInstance) courseChartInstance.destroy();
        courseChartInstance = new Chart(courseCtx, {
            type: 'bar',
            data: {
                labels: courseLabels,
                datasets: [{
                    label: 'Students',
                    data: courseValues
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } }
            }
        });
    }

    // 3) Pass / Fail pie chart
    const resultCtx = document.getElementById("resultChart");
    if(resultCtx){
        if(resultChartInstance) resultChartInstance.destroy();
        resultChartInstance = new Chart(resultCtx, {
            type: 'pie',
            data: {
                labels: ['Pass', 'Fail'],
                datasets: [{
                    data: [pass, fail]
                }]
            },
            options: {
                responsive: true
            }
        });
    }
}
// ===== COLLEGES DATA =====
let colleges = [
    {name: "ABC Engineering College", location: "Delhi"},
    {name: "XYZ Institute of Tech", location: "Mumbai"}
];

// ===== LOAD COLLEGES TO TABLE =====
function loadColleges() {
    let rows = "";
    colleges.forEach((c,i)=>{
        rows += `<tr>
                    <td>${c.name}</td>
                    <td>${c.location}</td>
                    <td><button onclick="deleteCollege(${i})">Delete</button></td>
                 </tr>`;
    });
    document.getElementById("college-table").innerHTML = rows;
}

// ===== ADD NEW COLLEGE =====
function addCollege() {
    let name = prompt("Enter College Name:");
    let location = prompt("Enter Location:");

    if(name && location){
        colleges.push({name, location});
        loadColleges();
        if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
    }
}

// ===== DELETE COLLEGE =====
function deleteCollege(i) {
    colleges.splice(i,1);
    loadColleges();
    if(typeof initDashboardAnalytics === 'function') initDashboardAnalytics();
}

// ====== PART C - PDF ID CARD (jsPDF) ======
function downloadIdCard(i) {
    const student = students[i];
    if(!student) return;

    // jsPDF from CDN (index/admin page me add karna hoga)
    if(!window.jspdf){
        alert("PDF library not loaded!");
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Simple ID card layout
    doc.setFillColor(0, 59, 114);
    doc.rect(0, 0, 210, 30, "F");
    doc.setTextColor(255,255,255);
    doc.setFontSize(18);
    doc.text("University ID Card", 70, 18);

    doc.setTextColor(0,0,0);
    doc.setFontSize(14);
    doc.text("Name: " + student.name, 20, 50);
    doc.text("Roll No: " + student.roll, 20, 60);
    doc.text("Course: " + (student.course || "N/A"), 20, 70);

    doc.setFontSize(10);
    doc.text("Generated by University Management System", 20, 90);

    doc.save("IDCard_" + student.roll + ".pdf");
}
