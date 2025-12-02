let studentsList = [
    {name: "Rahul", roll:"CS2025001"},
    {name: "Anjali", roll:"CS2025002"},
    {name: "Riya", roll:"CS2025003"}
];

let attendance = {}; 
let marks = {}; 

function loadAttendance() {
    let rows = "";
    studentsList.forEach((s,i)=>{
        rows += `<tr>
                    <td>${s.name}</td>
                    <td>${s.roll}</td>
                    <td>
                        <button onclick="markPresent(${i})">Present</button>
                        <button onclick="markAbsent(${i})">Absent</button>
                    </td>
                 </tr>`;
    });
    document.getElementById("att-table").innerHTML = rows;
}

function markPresent(i) {
    attendance[studentsList[i].roll] = "Present";
    alert(studentsList[i].name + " marked Present");
}

function markAbsent(i) {
    attendance[studentsList[i].roll] = "Absent";
    alert(studentsList[i].name + " marked Absent");
}

function loadMarks() {
    let rows = "";
    studentsList.forEach((s,i)=>{
        rows += `<tr>
                    <td>${s.name}</td>
                    <td>${s.roll}</td>
                    <td><input type="number" id="m${i}" placeholder="Enter Marks" min="0" max="100"></td>
                    <td><button onclick="saveMarks(${i})">Save</button></td>
                 </tr>`;
    });
    document.getElementById("mark-table").innerHTML = rows;
}

function saveMarks(i) {
    let val = document.getElementById("m"+i).value;
    if(val){
        marks[studentsList[i].roll] = val;
        alert("Marks Saved for " + studentsList[i].name);
    }
}
