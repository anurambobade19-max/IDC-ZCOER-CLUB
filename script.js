const API_URL = 'http://localhost:5000/api';
let currentEvents = [];

// Each member listed once under their team
const membersList = [
    { initials: "SM", name: "Suyash Mane", role: "SECRETARY", team: "Leadership", dept: "IDC • ZCOER", bio: "Secretary for Indian Data Club — ZCOER." },
    { initials: "RD", name: "Rohan Dhamude", role: "JOINT SECRETARY", team: "Leadership", dept: "IDC • ZCOER", bio: "Joint Secretary for Indian Data Club — ZCOER." },

    { initials: "AS", name: "Anzalna Shaikh", role: "EVENT MANAGEMENT", team: "Event Management", dept: "Event Management", bio: "Event Management team member at IDC ZCOER." },
    { initials: "DD", name: "Devyani Dhokrat", role: "EVENT MANAGEMENT", team: "Event Management", dept: "Event Management", bio: "Event Management team member at IDC ZCOER." },
    { initials: "OG", name: "Om Gosavi", role: "EVENT MANAGEMENT MEMBER", team: "Event Management", dept: "AIDS • SY", bio: "Event Management team member at IDC ZCOER." },
    { initials: "TP", name: "Trupti Poul", role: "EVENT MANAGEMENT MEMBER", team: "Event Management", dept: "AIML • FY", bio: "Event Management team member at IDC ZCOER." },
    { initials: "SK", name: "Soham Kale", role: "EVENT MANAGEMENT MEMBER", team: "Event Management", dept: "CS • FY", bio: "Event Management team member at IDC ZCOER." },
    { initials: "AK", name: "Avadhut Kulkarni", role: "EVENT MANAGEMENT MEMBER", team: "Event Management", dept: "IT • SY", bio: "Event Management team member at IDC ZCOER." },

    { initials: "RT", name: "Rudrapratap Therokar", role: "GRAPHICS TEAM LEAD", team: "Graphics", dept: "ZCOER", bio: "Leading visual design and posters for IDC ZCOER." },
    { initials: "YS", name: "Yash Sudrik", role: "GRAPHICS TEAM MEMBER", team: "Graphics", dept: "IT • SY", bio: "Graphics team member at IDC ZCOER." },
    { initials: "SX", name: "Saif Shaikh", role: "GRAPHICS TEAM MEMBER", team: "Graphics", dept: "CS • TY", bio: "Graphics team member at IDC ZCOER." },
    { initials: "GS", name: "Gloria Sonawane", role: "GRAPHICS TEAM MEMBER", team: "Graphics", dept: "AIDS • SY", bio: "Graphics team member at IDC ZCOER." },

    { initials: "YB", name: "Yash Belekar", role: "TECHNICAL TEAM LEAD", team: "Technical", dept: "ZCOER", bio: "Leading technical sessions and engineering at IDC ZCOER." },
    { initials: "MJ", name: "Mahesh Jadhav", role: "TECHNICAL TEAM MEMBER", team: "Technical", dept: "AIML • SY", bio: "Technical team member at IDC ZCOER." },
    { initials: "DM", name: "Dhanashree More", role: "TECHNICAL TEAM MEMBER", team: "Technical", dept: "AIDS • SY", bio: "Technical team member at IDC ZCOER." },
    { initials: "AB", name: "Anushka Bobade", role: "TECHNICAL TEAM MEMBER", team: "Technical", dept: "AIDS • SY", bio: "Technical team member at IDC ZCOER." },

    { initials: "SS", name: "Shubham Shinde", role: "DOCUMENTATION TEAM LEAD", team: "Documentation", dept: "ZCOER", bio: "Leading documentation and reports for IDC ZCOER." },
    { initials: "RW", name: "Rushkiesh Wakharkar", role: "DOCUMENTATION MEMBER", team: "Documentation", dept: "AIDS • TY", bio: "Documentation team member at IDC ZCOER." },

    { initials: "AM", name: "Aman Katre", role: "PR TEAM MEMBER", team: "PR", dept: "AIML • FY", bio: "PR team member at IDC ZCOER." },
    { initials: "KP", name: "Kiran Patel", role: "PR TEAM MEMBER", team: "PR", dept: "CS • SY", bio: "PR team member at IDC ZCOER." },
    { initials: "VG", name: "Vaishnavi Gaikwad", role: "PR TEAM MEMBER", team: "PR", dept: "AIDS • FY", bio: "PR team member at IDC ZCOER." },

    { initials: "OB", name: "Om Bodkhe", role: "SOCIAL MEDIA LEAD", team: "Social Media", dept: "ZCOER", bio: "Leading social media updates for IDC ZCOER." },
    { initials: "NR", name: "Nihal Roundhal", role: "SOCIAL MEDIA MEMBER", team: "Social Media", dept: "AIDS • SY", bio: "Social Media team member at IDC ZCOER." },
    { initials: "GM", name: "Gaurav Mutkule", role: "SOCIAL MEDIA MEMBER", team: "Social Media", dept: "IT • FY", bio: "Social Media team member at IDC ZCOER." },
    { initials: "AW", name: "Anurag Shigwan", role: "SOCIAL MEDIA MEMBER", team: "Social Media", dept: "CS • SY", bio: "Social Media team member at IDC ZCOER." },

    { initials: "SJ", name: "Sanchali Jadhav", role: "RESEARCH TEAM MEMBER", team: "Research", dept: "AIML • FY", bio: "Research team member at IDC ZCOER." },
    { initials: "SD", name: "Siddhant Kadu", role: "RESEARCH TEAM MEMBER", team: "Research", dept: "CS • FY", bio: "Research team member at IDC ZCOER." },

    { initials: "PD", name: "Purva Dhole", role: "TREASURER & SPONSORSHIP LEAD", team: "Treasurer & Sponsorship", dept: "ZCOER", bio: "Leading budget and sponsorship outreach for IDC ZCOER." },
    { initials: "PP", name: "Prathmesh Pataskar", role: "TREASURER & SPONSORSHIP MEMBER", team: "Treasurer & Sponsorship", dept: "AIDS • SY", bio: "Treasurer & Sponsorship team member at IDC ZCOER." }
];

const teamsOrder = [
    "Leadership",
    "Event Management",
    "Graphics",
    "Technical",
    "Documentation",
    "PR",
    "Social Media",
    "Research",
    "Treasurer & Sponsorship"
];

function createFlipCard(m) {
    return `
        <div class="flip-card" onclick="this.classList.toggle('flipped')">
            <div class="flip-card-inner">
                <div class="flip-front">
                    <div class="member-avatar">${m.initials}</div>
                    <div>
                        <h4>${m.name}</h4>
                        <span class="member-role-badge">${m.role}</span>
                    </div>
                    <p class="member-bio-short">${m.bio}</p>
                    <div class="card-bottom-bar">
                        <span>${m.dept}</span>
                        <span>Click to Flip ↻</span>
                    </div>
                </div>
                <div class="flip-back">
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h4>${m.name}</h4>
                            <span style="font-size:0.72rem; color:var(--lime);">Flip back ↺</span>
                        </div>
                        <span class="member-role-badge">${m.role}</span>
                        <p style="font-size:0.84rem; color:#d1d5db; margin-top:0.75rem;">Team: ${m.team}</p>
                        <p style="font-size:0.84rem; color:#d1d5db; margin-top:0.35rem;">${m.bio}</p>
                    </div>
                    <div class="card-bottom-bar">
                        <span>IDC • ZCOER</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderTeamGroups(selectedTeam = 'ALL') {
    const container = document.getElementById('team-groups-container');
    const groups = selectedTeam === 'ALL' ? teamsOrder : [selectedTeam];

    container.innerHTML = groups.map((teamName, index) => {
        const list = membersList.filter(m => m.team === teamName);
        return `
            <div style="${index > 0 ? 'margin-top: 2.5rem;' : ''}">
                <div class="role-group-label">${teamName.toUpperCase()} (${list.length})</div>
                <div class="grid-3">
                    ${list.map(createFlipCard).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function filterTeam(teamName, btnEl) {
    document.querySelectorAll('#team-filter-bar .filter-chip').forEach(c => c.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderTeamGroups(teamName);
}

renderTeamGroups('ALL');

// Events (No upcoming event by default)
function renderEvents() {
    const grid = document.getElementById('events-grid');
    const emptyState = document.getElementById('empty-events-state');

    if (!currentEvents.length) {
        emptyState.classList.remove('hidden');
        grid.innerHTML = '';
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = currentEvents.map(ev => `
        <div class="navy-card">
            <span class="status-badge ${ev.status === 'UPCOMING' ? 'live' : 'done'}">${ev.status}</span>
            <h3>${ev.title}</h3>
            <p class="event-meta">📅 ${ev.schedule_venue}</p>
            <p>${ev.description}</p>
        </div>
    `).join('');
}

async function loadEvents() {
    try {
        const res = await fetch(`${API_URL}/portal-data`);
        const data = await res.json();
        if (data.success) {
            currentEvents = data.events || [];
        }
    } catch {}
    renderEvents();
}

loadEvents();

// Interactive Kinetic Words
const kWords = document.querySelectorAll('.k-word');
const kDesc = document.getElementById('kinetic-desc');
let kIndex = 2;

function setActiveKWord(index) {
    kWords.forEach(w => w.classList.remove('active'));
    kWords[index].classList.add('active');
    kDesc.textContent = kWords[index].dataset.desc;
    kIndex = index;
}

kWords.forEach((word, idx) => {
    word.addEventListener('mouseenter', () => setActiveKWord(idx));
    word.addEventListener('click', () => setActiveKWord(idx));
});

setInterval(() => {
    setActiveKWord((kIndex + 1) % kWords.length);
}, 3200);

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('open');
        btn.querySelector('span').textContent = item.classList.contains('open') ? '−' : '+';
    });
});

function openJoinModal(e) {
    if (e) e.preventDefault();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('join-name').focus();
}

// Join Form -> SQLite DB
document.getElementById('join-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('join-status');
    const body = {
        fullName: document.getElementById('join-name').value,
        email: document.getElementById('join-email').value,
        phone: document.getElementById('join-phone').value,
        zcoerId: document.getElementById('join-zcoer-id').value,
        department: document.getElementById('join-dept').value,
        year: document.getElementById('join-year').value
    };

    try {
        const res = await fetch(`${API_URL}/join`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await res.json();
        status.style.color = data.success ? '#bef264' : '#ef4444';
        status.textContent = data.message;
        if (data.success) e.target.reset();
    } catch {
        status.style.color = '#ef4444';
        status.textContent = 'Backend server offline. Run "npm start" inside backend folder.';
    }
});

// Contact Form -> SQLite DB
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('contact-status');
    const body = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        phone: document.getElementById('contact-phone').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value
    };

    try {
        const res = await fetch(`${API_URL}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await res.json();
        status.style.color = data.success ? '#bef264' : '#ef4444';
        status.textContent = data.message;
        if (data.success) e.target.reset();
    } catch {
        status.style.color = '#ef4444';
        status.textContent = 'Backend server offline. Run "npm start" inside backend folder.';
    }
});