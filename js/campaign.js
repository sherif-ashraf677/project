document.addEventListener("DOMContentLoaded", async () => {
    let totalRaised = 0;
    const reply = await fetch("http://localhost:3000/users");
    const allUsers = await reply.json();
    console.log(allUsers);

    

    const userString = localStorage.getItem("user");
    const loggedInUser = JSON.parse(userString);
    const params = new URLSearchParams(window.location.search);
    const campaignId = params.get("id");

    try {
        const res = await fetch(`http://localhost:3000/campaigns/${campaignId}`);
        const data = await res.json();
        document.getElementById("camp-title").textContent = data.title;
        document.getElementById("camp-desc").textContent = data.description;
        document.getElementById("camp-deadline").textContent = data.deadline;
        document.getElementById("camp-img").src = data.image;
        
        console.log(data);

        const pledgesRes = await fetch(`http://localhost:3000/pledges?campaignId=${campaignId}`);
        const pledgesData = await pledgesRes.json();

         totalRaised = pledgesData.reduce((sum, pledge) => sum + pledge.amount, 0);

        document.getElementById("camp-raised").textContent = `Goal: $${data.goal} | Raised: $${totalRaised}`;

        let progressPercentage = Math.round((totalRaised / data.goal) * 100);
        let visualProgress = progressPercentage > 100 ? 100 : progressPercentage;
        document.getElementById("camp-progress-bar").style.width = `${visualProgress}%`;

        const pledgesForm = document.getElementById("pledges");

        // Toggle views based on login status
        const sessionUser = localStorage.getItem("user");
        if (sessionUser) {
            document.getElementById("donation-form").style.display = "block";
        } else {
            document.getElementById("login-prompt").style.display = "block";
        }

        pledgesForm.addEventListener('submit',async (e)=>{
            e.preventDefault();

            const amount = Number(document.getElementById("pledgeAmount").value);
            const errmsg = document.getElementById("pledgeMsg");

            if (amount <= 0 || !amount) {
                errmsg.textContent = "Invalid amount. Please enter a valid donation amount.";
                return;
            }
            
            if (!userString) {
                errmsg.textContent = "You must be logged in to donate.";
                return; 
            }
            
            const newPledge = {
                campaignId: data.id,
                userId: loggedInUser.id,
                amount,
            };
            try {
                await fetch('http://localhost:3000/pledges', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newPledge),
                });
            } catch (error) {
                console.error('Error submitting pledge:', error);
            }
            errmsg.textContent = "Thank you for your donation!";
            setTimeout(() => {
                window.location.reload();
            }, 3000);  
        });

        
    const btn_update = document.getElementById("btn_update");
    btn_update.addEventListener("click", () => {
        const userString = localStorage.getItem("user");
        const loggedInUser = JSON.parse(userString);
        if(data.creatorId != loggedInUser.id){
            msg.textContent = "You are not authorized to update this campaign.";
            return;
        }
        window.location.href = `update-campaign.html?id=${campaignId}`;
    });

    } catch (error) {
        console.error("Error fetching campaign:", error);
    }


   


    const btn_details = document.getElementById("btn_details");
    btn_details.addEventListener("click", () => { 
        fetchPledges(campaignId);
    });
    async function fetchPledges(campaignId) {
  try {
    const response = await fetch(`http://localhost:3000/pledges?campaignId=${campaignId}`);
    const pledges = await response.json();
    
    const pledgesList = document.getElementById("pledges-list");
    pledgesList.innerHTML = ""; 
    
    if (pledges.length === 0) {
      pledgesList.innerHTML = "<p>No pledges yet. Be the first to support this campaign!</p>";
      return;
    }

     
    
for (const pledge of pledges) {
    const pledgeElement = document.createElement("div");
    pledgeElement.classList.add("pledge");
    const user = allUsers.find(u => u.id === pledge.userId);
    console.log(pledge.userId);
    console.log(user);
    pledgeElement.innerHTML = `
      <p><strong>name:</strong> ${user.name}</p>
      <p><strong>userId:</strong> ${pledge.userId}</p>
      <p><strong>amount:</strong> $${pledge.amount}</p>
      <p><strong>campaignId:</strong> ${pledge.campaignId}</p>
      <br>
    `;
    pledgesList.appendChild(pledgeElement);
}
} catch(error){
    console.error("Error fetching pledges:", error);
    document.getElementById("pledges-list").innerHTML = "<p>Error loading pledges.</p>";
}

}});




