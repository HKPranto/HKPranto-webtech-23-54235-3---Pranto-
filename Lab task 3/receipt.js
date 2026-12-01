let name = localStorage.getItem("studentName");
let books = JSON.parse(localStorage.getItem("books"));
 
let output = "Name: " + name + "<br>";
output = output + "Books:<br>";
 
for (let i = 0; i < books.length; i++) {
    output = output + books[i] + "<br>";
}
 
let total = books.length * 200;
output = output + "Total Deposit: " + total + " Taka";
 
document.getElementById("receipt").innerHTML = output;
 
function goBack() {
    window.location.href = "index.html";
}
 