// Seat map configuration
const rows = 5;
const seatsPerRow = 10;
let selectedSeats = [];

// Generate seat map
function generateSeatMap() {
    const seatMap = document.getElementById('seatMap');
    seatMap.innerHTML = '';

    for (let row = 1; row <= rows; row++) {
        for (let seat = 1; seat <= seatsPerRow; seat++) {
            const seatElement = document.createElement('button');
            seatElement.className = 'seat available';
            seatElement.textContent = `${String.fromCharCode(64 + row)}${seat}`;
            seatElement.dataset.seat = `${String.fromCharCode(64 + row)}${seat}`;
            seatElement.addEventListener('click', toggleSeat);
            seatMap.appendChild(seatElement);
        }
    }

    // Randomly occupy some seats
    const occupiedSeats = Math.floor(Math.random() * 20) + 10; // 10-30 occupied seats
    const allSeats = document.querySelectorAll('.seat');
    for (let i = 0; i < occupiedSeats; i++) {
        const randomIndex = Math.floor(Math.random() * allSeats.length);
        if (!allSeats[randomIndex].classList.contains('occupied')) {
            allSeats[randomIndex].classList.remove('available');
            allSeats[randomIndex].classList.add('occupied');
        }
    }
}

// Toggle seat selection
function toggleSeat(event) {
    const seat = event.target;
    if (seat.classList.contains('occupied')) return;

    const seatId = seat.dataset.seat;
    if (seat.classList.contains('selected')) {
        seat.classList.remove('selected');
        seat.classList.add('available');
        selectedSeats = selectedSeats.filter(s => s !== seatId);
    } else {
        seat.classList.remove('available');
        seat.classList.add('selected');
        selectedSeats.push(seatId);
    }
    updateSelectedSeatsDisplay();
}

// Update selected seats display
function updateSelectedSeatsDisplay() {
    const selectedSeatsDiv = document.getElementById('selectedSeats');
    if (selectedSeats.length === 0) {
        selectedSeatsDiv.textContent = 'Selected Seats: None';
    } else {
        selectedSeatsDiv.textContent = `Selected Seats: ${selectedSeats.join(', ')}`;
    }
}

// Initialize seat map on page load
document.addEventListener('DOMContentLoaded', generateSeatMap);

// Form submission
document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const movie = document.getElementById('movie').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (!movie || !date || !time || selectedSeats.length === 0 || !name || !email) {
        alert('Please fill in all fields and select at least one seat.');
        return;
    }

    // Simple validation for date (must be today or future)
    const today = new Date().toISOString().split('T')[0];
    if (date < today) {
        alert('Please select a valid date.');
        return;
    }

    // Generate booking ID
    const bookingId = 'BK' + Date.now();

    // Display confirmation
    document.getElementById('bookingDetails').innerHTML = `
        <strong>Booking ID:</strong> ${bookingId}<br>
        <strong>Movie:</strong> ${movie}<br>
        <strong>Date:</strong> ${date}<br>
        <strong>Time:</strong> ${time}<br>
        <strong>Seats:</strong> ${selectedSeats.join(', ')}<br>
        <strong>Name:</strong> ${name}<br>
        <strong>Email:</strong> ${email}<br>
        <em>Thank you for your booking! A confirmation email has been sent.</em>
    `;

    document.getElementById('confirmation').classList.remove('hidden');
    document.getElementById('bookingForm').classList.add('hidden');
});