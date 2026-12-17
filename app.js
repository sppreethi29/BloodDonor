const sampleDonors = [
  {id:1,name:"Demo Donor One",group:"O+",location:"Coimbatore",phone:"9000000001"},
  {id:2,name:"Demo Donor Two",group:"A+",location:"Chennai",phone:"9000000002"},
  {id:3,name:"Demo Donor Three",group:"B+",location:"Coimbatore",phone:"9000000003"},
  {id:4,name:"Demo Donor Four",group:"AB+",location:"Erode",phone:"9000000004"}
];
const STORAGE_KEY = "blood-donor-directory-demo";
let donors = loadDonors();

function loadDonors(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : sampleDonors;
  } catch { return sampleDonors; }
}
function saveDonors(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(donors)); }
function renderDonors(){
  const group = document.getElementById("filterGroup").value;
  const location = document.getElementById("filterLocation").value.trim().toLowerCase();
  const filtered = donors.filter(d => (!group || d.group === group) && (!location || d.location.toLowerCase().includes(location)));
  document.getElementById("resultCount").textContent = `${filtered.length} donor(s)`;
  const list = document.getElementById("donorList");
  if(!filtered.length){ list.innerHTML = '<div class="empty">No matching donors found. Try changing your filters.</div>'; return; }
  list.innerHTML = filtered.map(d => `
    <article class="donor-card">
      <div class="card-top"><span class="blood">${escapeHTML(d.group)}</span><span class="sub">Demo listing</span></div>
      <h3>${escapeHTML(d.name)}</h3>
      <p>📍 ${escapeHTML(d.location)}</p>
      <p>☎ ${escapeHTML(d.phone)}</p>
      <div class="card-actions">
        <a class="call" href="tel:${encodeURIComponent(d.phone)}">Call (demo)</a>
        ${d.id > 4 ? `<button class="delete" data-delete="${d.id}">Delete</button>` : ""}
      </div>
    </article>`).join("");
  list.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", () => {
    donors = donors.filter(d => d.id !== Number(btn.dataset.delete)); saveDonors(); renderDonors();
  }));
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
document.getElementById("donorForm").addEventListener("submit", event => {
  event.preventDefault();
  const donor = {
    id: Date.now(),
    name: document.getElementById("name").value.trim(),
    group: document.getElementById("bloodGroup").value,
    location: document.getElementById("location").value.trim(),
    phone: document.getElementById("phone").value.trim()
  };
  if(!donor.name || !donor.group || !donor.location || !/^[0-9]{10}$/.test(donor.phone)) return;
  donors.unshift(donor); saveDonors(); event.target.reset(); renderDonors();
  alert("Demo donor added successfully.");
});
document.getElementById("filterGroup").addEventListener("change", renderDonors);
document.getElementById("filterLocation").addEventListener("input", renderDonors);
document.getElementById("clearFilters").addEventListener("click", () => {
  document.getElementById("filterGroup").value = "";
  document.getElementById("filterLocation").value = "";
  renderDonors();
});
function updateNetwork(){document.getElementById("network").textContent = navigator.onLine ? "Online" : "Offline";}
window.addEventListener("online",updateNetwork); window.addEventListener("offline",updateNetwork);
renderDonors(); updateNetwork();

if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
}
