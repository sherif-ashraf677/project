
    function selectFile(){
        document.getElementById('image').click();
    }
document.addEventListener('DOMContentLoaded', async () => {
    const campForm = document.getElementById('createCampaignForm');
    const categorySelect = document.getElementById('category');
    const newCategoryInput = document.getElementById('newCategory');
    const select=document.getElementById('category');
    const msg =document.getElementById('msg');
    const img =document.getElementById('image');


//load the categories dynamiccally 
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
        select.innerHTML = html;
    
    }
    catch(err){
        msg.textContent = ` ${err.message}`;
    }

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

        // Check login status first
        const userString = localStorage.getItem('user');
        if(!userString){
            msg.textContent = 'You must login first.';
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 3000);
            return;
        }
        const user = JSON.parse(userString);

        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const deadline = document.getElementById('deadline').value;

        // 1. Title Length Check
        if (title.trim().length < 5) {
            msg.textContent = "The campaign title must be at least 5 characters long.";
            return;
        }

        // 2. Description Length Check
        if (description.trim().length < 20) {
            msg.textContent = "Please provide a detailed description (at least 20 characters).";
            return;
        }

        // 3. Deadline Check (Future Date)
        const currentDate = new Date().toISOString().split('T')[0];
        if (deadline <= currentDate) {
            msg.textContent = "The campaign deadline must be a future date.";
            return;
        }

        // 4. Goal Check
        const goalValue = Number(document.getElementById('goal').value);
        if (goalValue <= 0) {
            msg.textContent = "Please enter a valid goal amount greater than 0.";
            return;
        }
        const goal = goalValue;

        // 5. Category Selection Check
        if (select.value === "") {
            msg.textContent = "Please select a category or create a new one.";
            return;
        }
        
        let finalCategory = select.value;
        if (finalCategory.toLowerCase() === 'new') {
            finalCategory = document.getElementById('newCategory').value;
        }

        
        const imageFile = img.files[0];
        
        if (!imageFile) {
            msg.textContent = "Please select an image.";
            return;
        }




        const reader = new FileReader();

        
        reader.addEventListener('load', async () => {
            const base64ImageString = reader.result;

            console.log(reader.result);

            const campaign = {
                title,
                creatorId: user.id,
                goal,
                raised: 0,
                deadline,
                isApproved: false,
                isRejected: false,
                category: finalCategory,
                description,
                image: base64ImageString
            };

            
            try {
                const response = await fetch('http://localhost:3000/campaigns', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(campaign)
                });
                
                if (response.ok) {
                    msg.textContent = "Campaign Created Successfully! Waiting for Admin approval.";
                    window.location.href = 'index.html';
                } else {
                    msg.textContent = "Failed to create campaign.";
                }
                
            } catch(error) {
                console.log(error);
                msg.textContent = 'Error connecting to JSON server.';
            }
        });

        
        reader.readAsDataURL(imageFile);
    });
});