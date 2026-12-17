
let donors = JSON.parse(localStorage.getItem("donors")) || [];

const form = document.getElementById("donorForm");
const donorList = document.getElementById("donorList");
const searchGroup = document.getElementById("searchGroup");

// Display donors
function displayDonors() {

    donorList.innerHTML = "";

    let selectedGroup = searchGroup.value;

    let filteredDonors = donors.filter(function(donor) {
        return selectedGroup === "" ||
               donor.bloodGroup === selectedGroup;
    });

    if (filteredDonors.length === 0) {
        donorList.textContent = "No donors found.";
    }

    filteredDonors.forEach(function(donor) {

        let div = document.createElement("div");
        div.className = "donor";

        let name = document.createElement("p");
        name.textContent = "Name: " + donor.name;

        let group = document.createElement("p");
        group.textContent = "Blood Group: " + donor.bloodGroup;

        let phone = document.createElement("p");
        phone.textContent = "Phone: " + donor.phone;

        div.appendChild(name);
        div.appendChild(group);
        div.appendChild(phone);

        donorList.appendChild(div);
    });
}

// Add donor
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let donor = {
        name: document.getElementById("name").value,
        bloodGroup: document.getElementById("bloodGroup").value,
        phone: document.getElementById("phone").value
    };

    donors.push(donor);

    localStorage.setItem("donors", JSON.stringify(donors));

    form.reset();

    displayDonors();

});

// Search donors
searchGroup.addEventListener("change", displayDonors);

// Show saved donors when page opens
displayDonors();

// Register service worker
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}
