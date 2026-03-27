const btn_campagin = document.getElementById("btn_campagin");
const btn_pledge = document.getElementById("btn_pledge");
const btn_logout = document.getElementById("btn_logout");
const table = document.getElementById("table");
const tbody = document.getElementById("table_body");
const thead = document.getElementById("table_head");
const btn_dashboard = document.getElementById("btn_dashboard");
const table_title = document.getElementById("table_title");
const user_name = document.getElementById("user_name");
const btn_home = document.getElementById("btn_home");
const user = JSON.parse(localStorage.getItem("user"));

document.addEventListener("DOMContentLoaded", async function () {
    user_name.textContent = user.name;
    try{
        const response2 = await fetch(`http://localhost:3000/campaigns?creatorId=${user.id}`);
        const campaigns = await response2.json();
        document.getElementById("campaign_count").textContent = campaigns.length;

        const response3 = await fetch(`http://localhost:3000/pledges?userId=${user.id}`);
        const pledges = await response3.json();
        document.getElementById("pledge_count").textContent = pledges.length;
    }catch(error){
        console.log(error.message); 
    }
});

btn_dashboard.addEventListener("click", async function () {
    btn_dashboard.classList.add("active");
    btn_home.classList.remove("active");
    btn_campagin.classList.remove("active");
    btn_pledge.classList.remove("active");
    window.location.href = "./user-dashboard.html";
});

btn_home.addEventListener("click", async function () {
    btn_home.classList.add("active");
    btn_dashboard.classList.remove("active");
    btn_campagin.classList.remove("active");
    btn_pledge.classList.remove("active");
    window.location.href = "./index.html";
});




btn_campagin.addEventListener("click", async function () {
    btn_campagin.classList.add("active");
    btn_dashboard.classList.remove("active");
    btn_home.classList.remove("active");
    btn_pledge.classList.remove("active");
    table_title.innerHTML = "<p>Campaigns</p><i class='fa-solid fa-table'></i>";

    try{
    const response = await fetch(`http://localhost:3000/campaigns?creatorId=${user.id}`);
    const campaigns = await response.json();
        if(campaigns.length === 0){
            tbody.innerHTML = "<tr><td colspan='10'>No campaigns found</td></tr>";
            return;
        }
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
        `;
        tbody.appendChild(row);

    });

        }catch(error){
            console.log(error.message);
        }

});

btn_pledge.addEventListener("click", async function () {
    btn_pledge.classList.add("active");
    btn_dashboard.classList.remove("active");
    btn_campagin.classList.remove("active");
    btn_home.classList.remove("active");
    table_title.innerHTML = "<p>Pledges</p><i class='fa-solid fa-table'></i>";

    try{
    const response = await fetch(`http://localhost:3000/pledges?userId=${user.id}`);
    const pledges = await response.json();
        if(pledges.length === 0){
            tbody.innerHTML = "<tr><td colspan='10'>No pledges found</td></tr>";
            return;
        }

    thead.innerHTML = "";
    tbody.innerHTML = "";

    const keys = Object.keys(pledges[0]);
    const headerRow = document.createElement("tr");
    for(let i = 0; i < keys.length; i++){
        const th = document.createElement("th");
        th.textContent = keys[i];
        headerRow.appendChild(th);
}

    
    thead.appendChild(headerRow);
    

    pledges.forEach(pledge => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${pledge.campaignId}</td>
        <td>${pledge.userId}</td>
        <td>${pledge.amount}</td>
        <td>${pledge.id}</td>`;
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

