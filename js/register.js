const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const errorMsg = document.getElementById("registerError");

        try {
        
            const res = await fetch(`http://localhost:3000/users?email=${email}`);
            const data = await res.json();

            if (data.length > 0) {
                errorMsg.textContent = "Email already exists";
                return;
            }
            

            const newUser = {
                name,
                email,
                password,
                role: "user",
                isActive: true
            };

            await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newUser)
            });

            window.location.href = "login.html";

        } catch (err) {
            console.log(err);
            errorMsg.textContent = "Error creating account";
        }
    });
}