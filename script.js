const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warningMessage = document.getElementById("warningMessage");
const searchInput = document.getElementById("searchInput");

// Initial Events
let events = [
    {
        name: "Tech Conference",
        date: "2026-01-20",
        description: "Annual technology conference"
    },
    {
        name: "Music Festival",
        date: "2025-12-10",
        description: "Live music and entertainment"
    },
    {
        name: "Startup Meetup",
        date: "2025-11-01",
        description: "Networking event for startups"
    },
    {
        name: "Business Fest",
        date: "2026-20-02",
        description: "Networking event for Businesses"
    }
];

// Display Year
document.getElementById("year").textContent = new Date().getFullYear();

// Render Events
function renderEvents(filteredEvents = events) {
    eventList.innerHTML = "";

    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date().toISOString().split("T")[0];
        if (event.date < today) {
            card.classList.add("past");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// Add Event
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if (!name || !date || !description) {
        warningMessage.textContent = "All fields are required!";
        return;
    }

    warningMessage.textContent = "";

    events.push({ name, date, description });
    eventForm.reset();
    renderEvents();
});

// Delete Event
function deleteEvent(index) {
    events.splice(index, 1);
    renderEvents();
}

// Search
searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(query) ||
        event.date.includes(query)
    );

    renderEvents(filtered);
});

// Initial Render
renderEvents();
