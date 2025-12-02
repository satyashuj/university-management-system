let exams = [
    {subject: "Java", date: "12-12-2025", time: "10:00 AM"},
    {subject: "DBMS", date: "14-12-2025", time: "02:00 PM"}
];

let results = [
    {subject: "Java", marks: 85},
    {subject: "DBMS", marks: 72}
];

function loadExams() {
    let rows = "";
    exams.forEach((e,i)=>{
        rows += `<tr>
                    <td>${e.subject}</td>
                    <td>${e.date}</td>
                    <td>${e.time}</td>
                    <td><button onclick="deleteExam(${i})">Delete</button></td>
                 </tr>`;
    });
    document.getElementById("exam-table").innerHTML = rows;
}

function addExam() {
    let subject = prompt("Enter subject:");
    let date = prompt("Enter date (DD-MM-YYYY):");
    let time = prompt("Enter time:");
    if(subject && date && time){
        exams.push({subject, date, time});
        loadExams();
    }
}

function deleteExam(i) {
    exams.splice(i,1);
    loadExams();
}

function loadResults() {
    let rows = "";
    results.forEach((r,i)=>{
        let status = r.marks >= 40 ? "PASS" : "FAIL";
        rows += `<tr>
                    <td>${r.subject}</td>
                    <td>${r.marks}</td>
                    <td>${status}</td>
                    <td><button onclick="deleteResult(${i})">Delete</button></td>
                 </tr>`;
    });
    document.getElementById("result-table").innerHTML = rows;
}

function addResult() {
    let subject = prompt("Enter subject:");
    let marks = prompt("Enter marks:");
    if(subject && marks){
        results.push({subject, marks: parseInt(marks)});
        loadResults();
    }
}

function deleteResult(i) {
    results.splice(i,1);
    loadResults();
}
