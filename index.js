const btn = document.getElementById("scrollbtn");
const target = document.getElementById("targetbtn");

btn.addEventListener('click', () => {
    setTimeout(() => {
        target.scrollIntoView()
    }, 300);
});
if (history.scrollRestoration) {
    history.scrollRestoration = "manual";
}

document.getElementById("subscribeBtn").addEventListener("click", async () => {

    console.log("Subscribe button clicked");

    const email = document.getElementById("footerEmail").value;

    console.log("Email:", email);
});

document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Contact form fields
    const first_name = document.getElementById("fname").value;
    const last_name = document.getElementById("lname").value;
    const email = document.getElementById("mail").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("msg").value;
    
    // CHANGED: Target the new unique checkbox ID 
    const isSubscribed = document.getElementById("newsletterCheck") ? document.getElementById("newsletterCheck").checked : false;
    
    // CHANGED: Safely grab the dedicated footer email input value if it exists
    const footerEmailInput = document.getElementById("footerEmail");
    const newsletterEmail = (footerEmailInput && footerEmailInput.value.trim() !== "") ? footerEmailInput.value : email;

    const formData = {
        first_name: first_name,
        last_name: last_name,
        email: email,
        phone: phone,
        message: message
    };

    try {
        // 1. Send contact details to primary table
        const response = await fetch('http://localhost:8080/api/save-user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        const result = await response.json();

        // 2. If checkbox is checked, hit the subscription database endpoint
        if (isSubscribed && response.ok) {
            const subData = { email: newsletterEmail }; 
            
            await fetch('http://localhost:8080/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(subData)
            });
        }

        alert(result.message || "Form processed successfully!");
        
        // Reset both form items on complete success
        document.getElementById('userForm').reset();
        if(footerEmailInput) footerEmailInput.value = "";
        if(document.getElementById("newsletterCheck")) document.getElementById("newsletterCheck").checked = false;

    } catch (err) {
        console.error(err);
        alert("An error occurred during submission.");
    }
});

document.getElementById("subscribeBtn").addEventListener("click", async () => {

    const email = document.getElementById("footerEmail").value;

    if(email.trim() === "") {
        alert("Please enter an email");
        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/subscribe",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email
                })
            }
        );

        const result = await response.json();

        alert(result.message);

    } catch (err) {

        console.error(err);
        alert("Subscription failed");
    }
});

// function print()
// {
//     console.log("First Name: ", document.getElementById("fname").value);
//     console.log("Last Name: ", document.getElementById("lname").value);
//     console.log("Email: ", document.getElementById("mail").value);
//     console.log("Message: ", document.getElementById("msg").value);
// }