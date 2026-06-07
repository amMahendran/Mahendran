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