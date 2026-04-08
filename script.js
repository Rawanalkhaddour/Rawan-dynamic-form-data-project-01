const form = document.getElementById("myForm");
const output = document.getElementById("output");

// Submit
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = {};

    formData.forEach((value, key) => {
        data[key] = value;
    });

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(data);

    localStorage.setItem("users", JSON.stringify(users));

    displayData();

    form.reset();
});

// Display
function displayData() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    output.innerHTML = "";

    users.forEach((user, index) => {
        output.innerHTML += `
            <div class="card">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Age:</strong> ${user.age}</p>
                <p><strong>Gender:</strong> ${user.gender}</p>
                <p><strong>Course:</strong> ${user.course}</p>
                <button onclick="deleteUser(${index})">Delete</button>
            </div>
        `;
    });
}

// Delete one user
function deleteUser(index) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.splice(index, 1);

    localStorage.setItem("users", JSON.stringify(users));

    displayData();
}


// Load on start
window.onload = displayData;