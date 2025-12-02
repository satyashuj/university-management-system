let student = {
    name: "Rahul Kumar",
    roll: "CS2025001",
    course: "B.Tech CSE",
    email: "rahul@example.com",
    fees: "Pending"
};

let attendance = [
    ["Java", 40, 45],
    ["DBMS", 38, 45],
    ["OS", 42, 45],
    ["CN", 44, 45]
];

let results = [
    ["Java", 89],
    ["DBMS", 76],
    ["OS", 69],
    ["CN", 82]
];

function loadProfile() {
    document.getElementById("name").innerHTML = student.name;
    document.getElementById("roll").innerHTML = student.roll;
    document.getElementById("course").innerHTML = student.course;
    document.getElementById("email").innerHTML = student.email;
}

function loadAttendance() {
    let table = "";
    attendance.forEach(sub => {
        let percent = ((sub[1] / sub[2]) * 100).toFixed(2) + "%";
        table += `<tr><td>${sub[0]}</td><td>${sub[1]}</td><td>${sub[2]}</td><td>${percent}</td></tr>`;
    });
    document.getElementById("attendance-table").innerHTML = table;
}

function loadResults() {
    let table = "";
    results.forEach(r => {
        let status = r[1] >= 40 ? "PASS" : "FAIL";
        table += `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${status}</td></tr>`;
    });
    document.getElementById("result-table").innerHTML = table;
}

function loadFees() {
    document.getElementById("fees-info").innerHTML =
        "Status: " + student.fees;
}

function payFees() {
    alert("Fees Payment Portal Coming Soon!");
}
