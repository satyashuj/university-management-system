let books = [
    {title: "Java Programming", author: "Herbert Schildt", available: true},
    {title: "DBMS Concepts", author: "Korth", available: false, roll: "CS2025001"}
];

function loadBooks() {
    let rows = "";
    books.forEach((b,i)=>{
        rows += `<tr>
                    <td>${b.title}</td>
                    <td>${b.author}</td>
                    <td>${b.available ? "Available" : "Issued"}</td>
                    <td>
                        ${b.available ? `<button onclick="issueBook(${i})">Issue</button>` 
                                       : `<button onclick="returnBook(${i})">Return</button>`}
                    </td>
                </tr>`;
    });
    document.getElementById("books-table").innerHTML = rows;
}

function addBook() {
    let title = prompt("Enter book name:");
    let author = prompt("Enter author:");
    if(title && author){
        books.push({title, author, available:true});
        loadBooks();
    }
}

function issueBook(i) {
    let roll = prompt("Enter student roll number:");
    if(roll){
        books[i].available = false;
        books[i].roll = roll;
        loadBooks();
        loadIssued();
    }
}

function returnBook(i) {
    books[i].available = true;
    delete books[i].roll;
    loadBooks();
    loadIssued();
}

function loadIssued() {
    let rows = "";
    books.forEach((b,i)=>{
        if(!b.available){
            rows += `<tr>
                        <td>${b.title}</td>
                        <td>${b.roll}</td>
                        <td><button onclick="returnBook(${i})">Return</button></td>
                    </tr>`;
        }
    });
    document.getElementById("issue-table").innerHTML = rows;
}
