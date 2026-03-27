

    function selectFile(){
        document.getElementById('image').click();
    }


document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const campaignId = params.get("id");

    const response = await fetch(`http://localhost:3000/campaigns/${campaignId}`);
    const campaign = await response.json();
    console.log(campaign);
    

    const campForm = document.getElementById('createCampaignForm');
    const title = document.getElementById('title');
    const description = document.getElementById('description');
    const goal = document.getElementById('goal');
    const deadline = document.getElementById('deadline');
    const categorySelect = document.getElementById('category');
    const newCategoryInput = document.getElementById('newCategory');
    const msg =document.getElementById('msg');
    const img =document.getElementById('image');


    title.value = campaign.title;
     description.value = campaign.description;
     goal.value = campaign.goal;

 
    try{
        const response = await fetch('http://localhost:3000/campaigns');
        const campaigns = await response.json();
        let html=`  <option value="">Select Category</option>
                    <option value="new"> Add a New Category</option> `;
        console.log(campaigns);
        const allCategories = campaigns.map(c => c.category);
        const uniqueCategories = [...new Set(allCategories)];
        uniqueCategories.forEach(category => {
            if(category){
                html += `<option value="${category}">${category}</option>`;
            }
        });
        categorySelect.innerHTML = html;
    
    }
    catch(err){
        msg.textContent = ` ${err.message}`;
    }

    categorySelect.value = campaign.category;
 function formatDate(dateStr) {
    const parts = dateStr.split("-");

    if (parts.length !== 3) return "";

    let day = parts[0].padStart(2, "0");
    let month = parts[1].padStart(2, "0");
    let year = parts[2];

    return `${year}-${month}-${day}`;
}

    deadline.value = formatDate(campaign.deadline);
   
const preview = document.getElementById('previewImage');
preview.src = campaign.image;

    // 1. Show/Hide new category input
    categorySelect.addEventListener('change', () => {
        if (categorySelect.value.toLowerCase() === 'new') {
            newCategoryInput.style.display = 'block'; 
            newCategoryInput.required = true;         
        } else {
            newCategoryInput.style.display = 'none';  
            newCategoryInput.required = false;        
        }
    });

    // 2. Form Submit
    campForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const titleValue = title.value;
        const descriptionValue = description.value;
        const deadlineValue = deadline.value;

        // 1. Title Length Check
        if (titleValue.trim().length < 5) {
            msg.textContent = "The campaign title must be at least 5 characters long.";
            return;
        }

        // 2. Description Length Check
        if (descriptionValue.trim().length < 20) {
            msg.textContent = "Please provide a detailed description (at least 20 characters).";
            return;
        }

        // 3. Deadline Check (Future Date)
  
        const currentDate = new Date();
        const deadlineDate = new Date(deadlineValue);
        if (deadlineDate <= currentDate) {
            msg.textContent = "The campaign deadline must be a future date.";
            return;
        }

        // 4. Goal Check
        const goalValue = Number(goal.value);
        if (goalValue <= 0) {
            msg.textContent = "Please enter a valid goal amount greater than 0.";
            return;
        }
        

        // 5. Category Selection Check
        if (categorySelect.value === "") {
            msg.textContent = "Please select a category or create a new one.";
            return;
        }
        
        let finalCategory = categorySelect.value;
        if (finalCategory.toLowerCase() === 'new') {
            finalCategory = document.getElementById('newCategory').value;
        }

        
       let updatedData = {
       title: titleValue,
       description: descriptionValue,
       goal:goalValue,
       deadline: deadlineValue,
       category: finalCategory,
       isApproved: false
    };

    const imageFile = img.files[0];

    if (imageFile) {
    const reader = new FileReader();
    reader.onload = async () => {
        updatedData.image = reader.result;
        await sendUpdate(updatedData);
    };
    reader.readAsDataURL(imageFile);
    } else if (campaign.image) {
    updatedData.image = campaign.image; 
    await sendUpdate(updatedData);
    } 

    async function sendUpdate(data) {
    try {
        const response = await fetch(`http://localhost:3000/campaigns/${campaignId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            msg.textContent = "Campaign updated Successfully! Waiting for Admin approval.";
            window.location.href = 'index.html';
        } else {
            msg.textContent = "Failed to update campaign.";
        }

    } catch(error) {
        console.log(error);
        msg.textContent = `Error ${error.message}`;
    }
    }
    
    
    });
});