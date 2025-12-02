function login() {
    let role = document.querySelector("select").value;

    if(role === "Student"){
        window.location.href = "student/student-dashboard.html";
    } 
    else if(role === "Admin"){
        window.location.href = "admin/admin-dashboard.html";
    }
    else if(role === "Faculty"){
        window.location.href = "faculty/faculty-dashboard.html";
    }
    else {
        alert("Select valid role");
    }
}
