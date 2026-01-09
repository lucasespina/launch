function updateCountdown() {
    const targetDate = new Date('2026-01-30T00:00:00').getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = "<div class='time-segment' style='grid-column: span 4;'><h2>Chegou o momento!</h2></div>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    updateElement('days', days);
    updateElement('hours', hours);
    updateElement('minutes', minutes);
    updateElement('seconds', seconds);
}

function updateElement(id, value) {
    const element = document.getElementById(id);
    const formattedValue = value < 10 ? `0${value}` : value;

    // Simple animation check: only animate if value changed? 
    // For now, just direct update to keep it smooth.
    if (element.innerText !== String(formattedValue)) {
        element.innerText = formattedValue;
    }
}

// Initial call
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);
