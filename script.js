const API="http://localhost:5000/api/campaigns";

const form=document.getElementById("campaignForm");

form.addEventListener("submit",createCampaign);

async function createCampaign(e){

e.preventDefault();

const campaign={

title:document.getElementById("title").value,

category:document.getElementById("category").value,

description:document.getElementById("description").value,

goal:document.getElementById("goal").value,

deadline:document.getElementById("deadline").value,

image:document.getElementById("image").value

};

await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(campaign)

});

form.reset();

loadCampaigns();

}

async function loadCampaigns(){

const res=await fetch(API);

const data=await res.json();

let output="";

data.forEach(c=>{

output+=`

<div class="card">

<h2>${c.title}</h2>

<p>${c.category}</p>

<p>${c.description}</p>

<h3>Goal ₹${c.goal}</h3>

<p>Raised ₹${c.raisedAmount}</p>

<p>${new Date(c.deadline).toLocaleDateString()}</p>

<button class="edit" onclick="editCampaign('${c._id}')">
Edit
</button>

<button class="delete" onclick="deleteCampaign('${c._id}')">
Delete
</button>

</div>

`;

});

document.getElementById("campaignList").innerHTML=output;

}

async function deleteCampaign(id){

await fetch(API+"/"+id,{

method:"DELETE"

});

loadCampaigns();

}

function editCampaign(id){

window.location="edit.html?id="+id;

}

loadCampaigns();