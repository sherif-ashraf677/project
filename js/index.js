
const container = document.getElementById("app");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const btn_log = document.getElementById("btn_log");
const link_signin = document.getElementById("link_signin");
const link_search = document.getElementById("link_search");
const link_dashboard = document.getElementById("link_dashboard");

// Navbar visibility toggle
const userString = localStorage.getItem("user");
if (userString) {
  link_signin.classList.add("hidden");
  btn_log.classList.remove("hidden");
  link_dashboard.classList.remove("hidden");
} else {
  link_signin.classList.remove("hidden");
  btn_log.classList.add("hidden");
  link_dashboard.classList.add("hidden");
}

link_dashboard.addEventListener("click", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user.role === "admin") {
    window.location.href = "dashboard.html";
  } else {
    window.location.href = "user-dashboard.html";
  }
});

btn_log.addEventListener("click", () => {
  localStorage.removeItem("user");
 const msg = document.getElementById("message");
    msg.classList.remove("hidden");
    msg.classList.add("success");
    msg.textContent = "Logged out successfully!";

    setTimeout(() => {
        msg.classList.add("hidden");
        window.location.href = "index.html";
    }, 3000);
});




async function fetchCampaigns(query = "", category = "") {
  const userString = localStorage.getItem('user');
  
  const params = new URLSearchParams();
  if (!userString) {
    params.append('isApproved', 'true');
  }
  if (query) {
    params.append('q', query);
  }
  if (category) {
    params.append('category', category);
  }

  const url = `http://localhost:3000/campaigns?${params.toString()}`;

  try {
    const [campaignsRes, pledgesRes] = await Promise.all([
      fetch(url),
      fetch('http://localhost:3000/pledges'),
    ]);
    const campaigns = await campaignsRes.json();
    const pledges = await pledgesRes.json();
    renderCampaigns(campaigns, pledges);
  } catch (err) {
    console.error('Failed to load campaigns:', err);
  }
}


function renderCampaigns(campaigns, pledges) {
  container.innerHTML = "";

  if (campaigns.length === 0) {
    container.innerHTML = "<p>No campaigns found</p>";
    return;
  }

  campaigns.forEach(c => {
    const div = document.createElement("div");
    div.className = "campaign-card";

    const totalRaised = pledges
      .filter(p => p.campaignId === c.id)
      .reduce((sum, p) => sum + p.amount, 0);

    const percentage = c.goal > 0 ? Math.round((totalRaised / c.goal) * 100) : 0;
    const visualWidth = Math.min(percentage, 100);

    div.innerHTML = `
    <img src="${c.image || 'https://via.placeholder.com/300'}" class="card-img">

    <div class="card-content">
      <h3>${c.title}</h3>

      <p class="desc">
        ${c.description ? c.description.substring(0, 60) : "No description"}
      </p>

      <p><strong>Goal:</strong> $${c.goal}</p>

      <div class="progress">
        <div class="progress-bar" style="width: ${visualWidth}%"></div>
      </div>

      <p class="progress-text">${percentage}% funded &mdash; $${totalRaised} raised</p>
    </div>
  `;

    div.onclick = () => {
      window.location.href = `campaign.html?id=${c.id}`;
    };

    container.appendChild(div);
  });
}



searchInput.addEventListener("input", () => {
    fetchCampaigns(searchInput.value, categorySelect.value);
  });
  
  categorySelect.addEventListener("change", () => {
    fetchCampaigns(searchInput.value, categorySelect.value);
  });

fetchCampaigns();


