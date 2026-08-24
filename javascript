document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;

    if (name === "" || roll === "" || email === "" || course === "") {
        document.getElementById("result").innerHTML =
            "<p>Please fill all the fields.</p>";
        return;
    }

    document.getElementById("result").innerHTML =
        "<h3>Student Details</h3>" +
        "<p><b>Name:</b> " + name + "</p>" +
        "<p><b>Roll Number:</b> " + roll + "</p>" +
        "<p><b>Email:</b> " + email + "</p>" +
        "<p><b>Course:</b> " + course + "</p>";

});
