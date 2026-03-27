const btn_user = document.getElementById("btn_user");
const btn_campagin = document.getElementById("btn_campagin");
const btn_pledge = document.getElementById("btn_pledge");
const btn_logout = document.getElementById("btn_logout");
const table = document.getElementById("table");
const tbody = document.getElementById("table_body");
const thead = document.getElementById("table_head");
const btn_dashboard = document.getElementById("btn_dashboard");
const table_title = document.getElementById("table_title");
const profile_name = document.getElementById("profile_name");
const btn_home = document.getElementById("btn_home");

document.addEventListener("DOMContentLoaded", async function () {
    try{
        const response = await fetch("http://localhost:3000/users");
        const users = await response.json();
        if(users.length === 0){
            document.getElementById("user_count").textContent = 0;
            return;
        }
        let count = 0;
        users.forEach(user => {
            if(user.isActive && user.role == "user"){
                count++;
            }

            const admin = users.find(user => user.role == "admin");
           profile_name.textContent = admin.name;

        });
        console.log(count);
        document.getElementById("user_count").textContent = count;

        const response2 = await fetch("http://localhost:3000/campaigns");
        const campaigns = await response2.json();
        let count2 = 0;
        campaigns.forEach(campaign => {
            if(campaign.isApproved){
                count2++;
            }
        });
        console.log(campaigns.length);
        document.getElementById("campaign_count").textContent = count2;

        const response3 = await fetch("http://localhost:3000/pledges");
        const pledges = await response3.json();
        console.log(pledges.length);
        document.getElementById("pledge_count").textContent = pledges.length;
    }catch(error){
        console.log(error.message);
    }
});

btn_home.addEventListener("click", async function () {
    btn_home.classList.add("active");
    btn_user.classList.remove("active");
    btn_campagin.classList.remove("active");
    btn_pledge.classList.remove("active");
    window.location.href = "./index.html";
});

btn_dashboard.addEventListener("click", async function () {
    btn_dashboard.classList.add("active");
    btn_user.classList.remove("active");
    btn_campagin.classList.remove("active");
    btn_pledge.classList.remove("active");
    window.location.href = "./dashboard.html";
});

btn_user.addEventListener("click", async function () {
    btn_user.classList.add("active");
    btn_dashboard.classList.remove("active");
    btn_campagin.classList.remove("active");
    btn_pledge.classList.remove("active");
    table_title.innerHTML = "<p>Users</p><i class='fa-solid fa-users'></i>";

    try{
    const response = await fetch("http://localhost:3000/users");
    const users = await response.json();
    if(users.length === 0){
        tbody.innerHTML = "<tr><td colspan='6'>No users found</td></tr>";
        return;
    }
    console.log(users);

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const keys = Object.keys(users[0]);
    const headerRow = document.createElement("tr");

    keys.forEach(key => {
        const th = document.createElement("th");
        th.textContent = key;
        headerRow.appendChild(th);
    });

    const changeStatus = document.createElement("th");
    changeStatus.textContent = "Change Status";
    headerRow.appendChild(changeStatus);
    thead.appendChild(headerRow);


    users.forEach(user => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.role}</td>
        <td>${user.isActive}</td>
        <td>${user.email}</td>
        <td>${user.password}</td>
        <td><button class="change-status">${user.isActive ? "Deactivate" : "Activate"}</button></td>
        `;
        const btn_status = row.querySelector(".change-status");
        btn_status.addEventListener("click", async function () {
            
            const response = await fetch(`http://localhost:3000/users/${user.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    isActive: !user.isActive
                })
            });
            const updatedUser = await response.json();
       
            console.log(updatedUser);
            user.isActive = updatedUser.isActive;
            row.children[3].textContent = user.isActive ? "true" : "false";
            btn_status.textContent = user.isActive ? "Deactivate" : "Activate";

            if(user.isActive){
                document.getElementById("user_count").textContent++;
            }else{
                document.getElementById("user_count").textContent--;
            }
        
        });
        tbody.appendChild(row);

    });

        }catch(error){
            console.log(error.message);
        }

});


btn_campagin.addEventListener("click", async function () {
    btn_campagin.classList.add("active");
    btn_dashboard.classList.remove("active");
    btn_user.classList.remove("active");
    btn_pledge.classList.remove("active");
    table_title.innerHTML = "<p>Campaigns</p><i class='fa-solid fa-table'></i>";

    try{
    const response = await fetch("http://localhost:3000/campaigns");
    const campaigns = await response.json();

    console.log(campaigns);

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const keys = Object.keys(campaigns[0]);
    const headerRow = document.createElement("tr");
    for(let i = 0; i < keys.length; i++){
        if(keys[i] == "image"){
            continue;
        }
        const th = document.createElement("th");
        th.textContent = keys[i];
        headerRow.appendChild(th);
}

    const changeStatus = document.createElement("th");
    changeStatus.textContent = "Change Status";
    headerRow.appendChild(changeStatus);
    thead.appendChild(headerRow);
    


    campaigns.forEach(campaign => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${campaign.id}</td>
        <td>${campaign.title}</td>
        <td>${campaign.creatorId}</td>
        <td>${campaign.goal}</td>
        <td>${campaign.raised}</td>
        <td>${campaign.deadline}</td>
        <td>${campaign.isApproved}</td>
        <td>${campaign.isRejected}</td>
        <td>${campaign.category}</td>
        <td>${campaign.description}</td>
        <td><button class="change-status btn_status">${campaign.isApproved ? "Deactivate" : "Activate"}</button></td>
        <td><button class="change-status btn_delete">Delete</button></td>
        `;
        const btn_status = row.querySelector(".btn_status");
        const btn_delete = row.querySelector(".btn_delete");

        btn_delete.addEventListener("click", async function () {
            
            const response = await fetch(`http://localhost:3000/campaigns/${campaign.id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            });

            document.getElementById("campaign_count").textContent--;
            row.remove();
        
        });

        btn_status.addEventListener("click", async function () {
            
            const response = await fetch(`http://localhost:3000/campaigns/${campaign.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    isApproved: !campaign.isApproved
                })
            });
            const updatedCampaign = await response.json();
       
            console.log(updatedCampaign);
            campaign.isApproved = updatedCampaign.isApproved;
            row.children[6].textContent = campaign.isApproved ? "true" : "false";
            btn_status.textContent = campaign.isApproved ? "Deactivate" : "Activate";

            if(campaign.isApproved){
                document.getElementById("campaign_count").textContent++;
            }else{
                document.getElementById("campaign_count").textContent--;
            }
        });
        tbody.appendChild(row);

    });

        }catch(error){
            console.log(error.message);
        }

});

btn_pledge.addEventListener("click", async function () {
    btn_pledge.classList.add("active");
    btn_dashboard.classList.remove("active");
    btn_user.classList.remove("active");
    btn_campagin.classList.remove("active");
    table_title.innerHTML = "<p>Pledges</p><i class='fa-solid fa-table'></i>";

    try{
    const response = await fetch("http://localhost:3000/pledges");
    const pledges = await response.json();
    if(pledges.length === 0){
        tbody.innerHTML = "<tr><td colspan='6'>No pledges found</td></tr>";
        return;
    }
    console.log(pledges);

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const keys = Object.keys(pledges[0]);
    const headerRow = document.createElement("tr");
    for(let i = 0; i < keys.length; i++){
        const th = document.createElement("th");
        th.textContent = keys[i];
        headerRow.appendChild(th);
}

    const changeStatus = document.createElement("th");
    changeStatus.textContent = "delete";
    headerRow.appendChild(changeStatus);
    thead.appendChild(headerRow);
    

    pledges.forEach(pledge => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${pledge.campaignId}</td>
        <td>${pledge.userId}</td>
        <td>${pledge.amount}</td>
        <td>${pledge.id}</td>
        <td><button class="change-status">delete</button></td>
        `;
        const btn_status = row.querySelector(".change-status");
        btn_status.addEventListener("click", async function () {

            const response = await fetch(`http://localhost:3000/pledges/${pledge.id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            row.remove();
            document.getElementById("pledge_count").textContent--;

          
        });
        tbody.appendChild(row);

    });

        }catch(error){
            console.log(error.message);
        }

});

btn_logout.addEventListener("click", function () {
    localStorage.removeItem("user");
    window.location.href = "./index.html";
});

