async function detectAccount() {

    let username = document.getElementById("username").value.trim();

    let followers = parseInt(document.getElementById("followers").value);
    let following = parseInt(document.getElementById("following").value);
    let posts = parseInt(document.getElementById("posts").value);
    let accountAge = parseInt(document.getElementById("accountAge").value);

    let profilePicture =
        document.getElementById("profilePicture").value === "Yes";

    let verified =
        document.getElementById("verified").value === "Yes";

    if (
        username === "" ||
        isNaN(followers) ||
        isNaN(following) ||
        isNaN(posts) ||
        isNaN(accountAge)
    ) {
        alert("Please fill all fields.");
        return;
    }

    const request = {
        username: username,
        followers: followers,
        following: following,
        posts: posts,
        accountAge: accountAge,
        profilePicture: profilePicture,
        verified: verified
    };

    try {

        const response = await fetch("http://localhost:8080/api/detect", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });

        const data = await response.json();

        document.getElementById("result").style.display = "block";

        document.getElementById("followersResult").innerHTML = followers;
        document.getElementById("followingResult").innerHTML = following;
        document.getElementById("postsResult").innerHTML = posts;
        document.getElementById("ageResult").innerHTML = accountAge + " years";
        document.getElementById("profilePicResult").innerHTML =
            profilePicture ? "Yes" : "No";
        document.getElementById("verifiedResult").innerHTML =
            verified ? "Yes" : "No";

        let color = "green";

        if (data.result === "Fake Account") {
            color = "red";
        }

        document.getElementById("prediction").innerHTML =
            `<span style="color:${color};font-size:24px;font-weight:bold;">
                ${data.result}
             </span>
             <br><br>
             <b>Confidence:</b> ${data.confidence}%<br><br>
             <b>Reason:</b> ${data.reason}`;

    } catch (error) {

        alert("Cannot connect to Spring Boot Backend.");

        console.log(error);
    }
}