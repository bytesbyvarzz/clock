
function updateClock() {
    const now = new Date();

    // Get current time
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Digital clock
    const displayHours = hours % 12 || 12;

    document.getElementById("digital-clock").textContent =
        `${String(displayHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    document.getElementById("ampm").textContent =
        hours >= 12 ? "PM" : "AM";

    // Date
    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    // Analog clock angles
    const hourAngle = (hours % 12) * 30 + minutes * 0.5;
    const minuteAngle = minutes * 6 + seconds * 0.1;
    const secondAngle = seconds * 6;

    document.getElementById("hour").style.transform =
        `translateX(-50%) rotate(${hourAngle}deg)`;

    document.getElementById("minute").style.transform =
        `translateX(-50%) rotate(${minuteAngle}deg)`;

    document.getElementById("second").style.transform =
        `translateX(-50%) rotate(${secondAngle}deg)`;
    
    // Analog clock day and date
document.getElementById("analog-day").textContent =
    now.toLocaleDateString("en-IN", {
        weekday: "long"
    });

document.getElementById("analog-date").textContent =
    now.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Update every second
updateClock();
setInterval(updateClock, 1000);
