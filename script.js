let employees = JSON.parse(localStorage.getItem("employees")) || [];

let employeeCounter =
    parseInt(localStorage.getItem("employeeCounter")) || 1;

let editIndex = null;   // FIXED (was -1 before, now uses ID)

function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function addEmployee() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;
    let salary = document.getElementById("salary").value;

    // ✅ Validation
    if (!name || !email || !department || !salary) {
        alert("Please fill all fields");
        return;
    }

    let emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(email)) {
        alert("Enter valid email");
        return;
    }

    if (isNaN(salary) || salary <= 0) {
        alert("Salary must be a positive number");
        return;
    }

    // ✅ ADD MODE
    if (editIndex === null) {

        let id = "EMP" + String(employeeCounter).padStart(3, "0");

        employeeCounter++;
        localStorage.setItem("employeeCounter", employeeCounter);

        employees.push({
            id,
            name,
            email,
            department,
            salary
        });

    } 

    // ✅ EDIT MODE (FIXED)
    else {

        let emp = employees.find(e => e.id === editIndex);

        emp.name = name;
        emp.email = email;
        emp.department = department;
        emp.salary = salary;

        editIndex = null;
    }

    saveEmployees();
    clearForm();
    displayEmployees();
}

function deleteEmployee(id) {

    if (!confirm("Are you sure you want to delete this employee?")) return;

    employees = employees.filter(emp => emp.id !== id);
    saveEmployees();
    displayEmployees();
}

function editEmployee(id) {

    let emp = employees.find(e => e.id === id);

    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("department").value = emp.department;
    document.getElementById("salary").value = emp.salary;

    editIndex = id;   // store ID safely
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";
}

function displayEmployees() {

    let search = document.getElementById("search").value.toLowerCase();

    let output = "";

    let filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(search) ||
        emp.id.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        document.getElementById("employeeList").innerHTML =
            `<tr><td colspan="6">No employees found</td></tr>`;

        document.getElementById("count").innerText = employees.length;
        return;
    }

    filtered.forEach(emp => {

        output += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.department}</td>
                <td>${emp.salary}</td>
                <td>
                    <button onclick="editEmployee('${emp.id}')">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee('${emp.id}')">Delete</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("employeeList").innerHTML = output;
    document.getElementById("count").innerText = employees.length; // FIXED
}

displayEmployees();