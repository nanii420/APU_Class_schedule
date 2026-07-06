// store ALL weeks here
let routines = {};

function loadData() {
    const saved = localStorage.getItem("routines");

    if (saved) {
        routines = JSON.parse(saved);
    } else {
        routines = {};
    }
}
loadData();

function saveData() {
    localStorage.setItem("routines", JSON.stringify(routines));
}


let currentWeek = 1;
const maxWeek = 12;
function renderWeek() {
    document.getElementById("weekNumber").innerText =
        `Week ${currentWeek} / ${maxWeek}`;
}

function changeWeek(step) {
    currentWeek += step;

    if (currentWeek < 1) currentWeek = 1;
    if (currentWeek > maxWeek) currentWeek = maxWeek;

    renderWeek();
    render();
}



function addClass() {
    const day = document.getElementById("day").value;
    const course = document.getElementById("course").value.trim();
    const time = document.getElementById("time").value.trim();
    const room = document.getElementById("room").value.trim();
    const faculty = document.getElementById("faculty").value.trim();

    if (!course || !time || !room || !faculty) return;

    // ensure week exists
    if (!routines[currentWeek]) {
        routines[currentWeek] = [];
    }

    routines[currentWeek].push({
        day,
        course,
        time,
        room,
        faculty,
        status: "upcoming"
    });

    saveData();
    render();
}

function deleteClass(index) {
    if (!routines[currentWeek]) return;
    routines[currentWeek].splice(index, 1);
    saveData();
    render();
}

function editClass(index) {
    const c = routines[currentWeek][index];

    document.getElementById("day").value = c.day;
    document.getElementById("course").value = c.course;
    document.getElementById("time").value = c.time;
    document.getElementById("room").value = c.room;
    document.getElementById("faculty").value = c.faculty;

    // remove old entry so new one replaces it when you press Add
    routines[currentWeek].splice(index, 1);

    saveData();
    render();
}

function toggleCancel(index) {
    const routine = routines[currentWeek];
    routine[index].status =
        routine[index].status === "cancelled" ? "upcoming" : "cancelled";

    saveData();
    render();
}

function toggleFinish(index) {
    const routine = routines[currentWeek];
    routine[index].status =
        routine[index].status === "finished" ? "upcoming" : "finished";

    saveData();
    render();
}

function render() {

    const schedule = document.getElementById("schedule");
    schedule.innerHTML = "";

    const days = ["Monday","Tuesday","Wednesday","Thursday","Friday"];

    // get current week routine safely
    const routine = routines[currentWeek] || [];

    days.forEach(day => {

        const dayDiv = document.createElement("div");
        dayDiv.className = "day";
        dayDiv.innerHTML = `<h2>${day}</h2>`;

        const container = document.createElement("div");

        routine.forEach((c, index) => {

            if (c.day !== day) return;

            const card = document.createElement("div");

            let stateClass = "upcoming";
            if (c.status === "finished") stateClass = "finished";
            if (c.status === "cancelled") stateClass = "cancelled";

            card.className = `card ${stateClass}`;

            card.innerHTML = `
    <h3>${c.course}</h3>
    <p>${c.time}</p>
    <p>${c.room}</p>
    <p>${c.faculty}</p>

    <button onclick="toggleCancel(${index})">Cancel</button>
    <button onclick="toggleFinish(${index})">Finish</button>
    <button onclick="editClass(${index})">Edit</button>
    <button onclick="deleteClass(${index})">Delete</button>
`;

            container.appendChild(card);
        });

        dayDiv.appendChild(container);
        schedule.appendChild(dayDiv);
    });
}
renderWeek();

render();
