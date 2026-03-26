// ===============================
// DEFAULT DATA
// ===============================
const defaultMembers = [
  { name: "Batman", role: "Strategist" },
  { name: "Superman", role: "Team Leader" },
  { name: "Wonder Woman", role: "Warrior" },
  { name: "Flash", role: "Speed Specialist" },
  { name: "Aquaman", role: "Ocean Defense" },
  { name: "Green Lantern", role: "Energy Control" },
  { name: "Cyborg", role: "Tech Support" }
];

const defaultMissions = [
  { name: "Gotham Surveillance", status: "Active" },
  { name: "Central City Threat Scan", status: "In Progress" },
  { name: "Atlantis Defense", status: "Pending" }
];

const defaultAnnouncements = [
  "Team meeting tonight at 8PM",
  "Batman upgraded security protocols",
  "Flash completed speed-force diagnostics"
];

// ===============================
// FIRST LOAD STORAGE
// ===============================
if (!localStorage.getItem("members")) {
  localStorage.setItem("members", JSON.stringify(defaultMembers));
}

if (!localStorage.getItem("missions")) {
  localStorage.setItem("missions", JSON.stringify(defaultMissions));
}

if (!localStorage.getItem("announcements")) {
  localStorage.setItem("announcements", JSON.stringify(defaultAnnouncements));
}

// ===============================
// LOGIN SYSTEM
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
      const loginMsg = document.getElementById("loginMsg");

      if (username === "admin" && password === "1234") {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "dashboard.html";
      } else {
        loginMsg.textContent = "Invalid username or password!";
      }
    });
  }
});

// ===============================
// CHECK LOGIN
// ===============================
function checkLogin() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    window.location.href = "index.html";
  }
}

// ===============================
// LOGOUT
// ===============================
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}

// ===============================
// DASHBOARD
// ===============================
function loadDashboard() {
  const members = JSON.parse(localStorage.getItem("members")) || [];
  const missions = JSON.parse(localStorage.getItem("missions")) || [];
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  document.getElementById("memberCount").textContent = members.length;
  document.getElementById("missionCount").textContent = missions.length;
  document.getElementById("announcementCount").textContent = announcements.length;

  const recentMembers = document.getElementById("recentMembers");
  const recentMissions = document.getElementById("recentMissions");

  if (recentMembers) {
    recentMembers.innerHTML = "";
    members.slice(0, 5).forEach(member => {
      recentMembers.innerHTML += `<li>${member.name} - ${member.role}</li>`;
    });
  }

  if (recentMissions) {
    recentMissions.innerHTML = "";
    missions.slice(0, 5).forEach(mission => {
      recentMissions.innerHTML += `<li>${mission.name} - ${mission.status}</li>`;
    });
  }
}

// ===============================
// MEMBERS
// ===============================
function loadMembers() {
  const memberList = document.getElementById("memberList");
  const members = JSON.parse(localStorage.getItem("members")) || [];

  memberList.innerHTML = "";

  members.forEach((member, index) => {
    memberList.innerHTML += `
      <div class="member-card">
        <h3>🦸 ${member.name}</h3>
        <p><strong>Role:</strong> ${member.role}</p>
        <button class="delete-btn" onclick="deleteMember(${index})">Delete</button>
      </div>
    `;
  });
}

function addMember() {
  const name = document.getElementById("memberName").value.trim();
  const role = document.getElementById("memberRole").value.trim();

  if (name === "" || role === "") {
    alert("Please fill in all member details.");
    return;
  }

  const members = JSON.parse(localStorage.getItem("members")) || [];
  members.push({ name, role });
  localStorage.setItem("members", JSON.stringify(members));

  document.getElementById("memberName").value = "";
  document.getElementById("memberRole").value = "";

  loadMembers();
}

function deleteMember(index) {
  const members = JSON.parse(localStorage.getItem("members")) || [];
  members.splice(index, 1);
  localStorage.setItem("members", JSON.stringify(members));
  loadMembers();
}

// ===============================
// MISSIONS
// ===============================
function loadMissions() {
  const missionList = document.getElementById("missionList");
  const missions = JSON.parse(localStorage.getItem("missions")) || [];

  missionList.innerHTML = "";

  missions.forEach((mission, index) => {
    missionList.innerHTML += `
      <div class="mission-card">
        <h3>🎯 ${mission.name}</h3>
        <p><strong>Status:</strong> ${mission.status}</p>
        <button class="delete-btn" onclick="deleteMission(${index})">Delete</button>
      </div>
    `;
  });
}

function addMission() {
  const name = document.getElementById("missionName").value.trim();
  const status = document.getElementById("missionStatus").value.trim();

  if (name === "" || status === "") {
    alert("Please fill in all mission details.");
    return;
  }

  const missions = JSON.parse(localStorage.getItem("missions")) || [];
  missions.push({ name, status });
  localStorage.setItem("missions", JSON.stringify(missions));

  document.getElementById("missionName").value = "";
  document.getElementById("missionStatus").value = "";

  loadMissions();
}

function deleteMission(index) {
  const missions = JSON.parse(localStorage.getItem("missions")) || [];
  missions.splice(index, 1);
  localStorage.setItem("missions", JSON.stringify(missions));
  loadMissions();
}

// ===============================
// ANNOUNCEMENTS
// ===============================
function loadAnnouncements() {
  const announcementList = document.getElementById("announcementList");
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  announcementList.innerHTML = "";

  announcements.forEach((announcement, index) => {
    announcementList.innerHTML += `
      <div class="announcement-card">
        <h3>📢 Announcement ${index + 1}</h3>
        <p>${announcement}</p>
        <button class="delete-btn" onclick="deleteAnnouncement(${index})">Delete</button>
      </div>
    `;
  });
}

function addAnnouncement() {
  const text = document.getElementById("announcementText").value.trim();

  if (text === "") {
    alert("Please enter an announcement.");
    return;
  }

  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements.unshift(text);
  localStorage.setItem("announcements", JSON.stringify(announcements));

  document.getElementById("announcementText").value = "";

  loadAnnouncements();
}

function deleteAnnouncement(index) {
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements.splice(index, 1);
  localStorage.setItem("announcements", JSON.stringify(announcements));
  loadAnnouncements();
}