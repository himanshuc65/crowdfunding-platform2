const API = "http://localhost:5000/api/campaigns";

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function loadCampaign(){

    const res = await fetch(API + "/" + id);

    const data = await res.json();

    document.getElementById("title").value = data.title;
    document.getElementById("category").value = data.category;
    document.getElementById("description").value = data.description;
    document.getElementById("goal").value = data.goal;
    document.getElementById("deadline").value =
    data.deadline.split("T")[0];
    document.getElementById("image").value = data.image;

}

loadCampaign();

document.getElementById("editForm").addEventListener("submit", updateCampaign);

async function updateCampaign(e){

    e.preventDefault();

    const campaign = {

        title: document.getElementById("title").value,

        category: document.getElementById("category").value,

        description: document.getElementById("description").value,

        goal: document.getElementById("goal").value,

        deadline: document.getElementById("deadline").value,

        image: document.getElementById("image").value

    };

    await fetch(API + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type":"application/json"
        },

        body: JSON.stringify(campaign)

    });

    alert("Campaign Updated Successfully");

    window.location = "index.html";

}