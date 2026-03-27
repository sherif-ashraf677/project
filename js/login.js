const loginForm = document.getElementById("loginForm");
const errorMsg = document.getElementById("loginError");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}`);
        const users = await res.json();

       
       
        if (users.length === 0) {
            errorMsg.textContent = "Invalid email or password";
            return;
        }

        const user = users[0];

       
        if (!user.isActive) {
            errorMsg.textContent = "Your account is banned";
            return;
        }

      
        localStorage.setItem("user", JSON.stringify(user));

        
        if (user.role === "admin") {
            window.location.href = "dashboard.html";
        } else {
            window.location.href = "index.html";
        }

    } catch (err) {
        console.log(err);
        errorMsg.textContent = "Server error";
    }
});