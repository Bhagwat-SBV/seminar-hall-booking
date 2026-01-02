let bookings = JSON.parse(localStorage.getItem("hallBookings")) || [];

const bookingForm = document.getElementById("bookingForm");
const tableBody = document.getElementById("bookingTableBody");

function renderBookings() {
    tableBody.innerHTML = "";

    bookings.forEach((b, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${b.hall}</td>
                <td>${b.date}</td>
                <td>${b.slot}</td>
                <td><span class="status pending">${b.status}</span></td>
                <td><button class="btn-delete" onclick="deleteBooking(${index})">Cancel</button></td>
            </tr>
        `;
    });
}

bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const hall = hallName.value;
    const date = eventDate.value;
    const slot = timeSlot.value;

    const exists = bookings.find(
        b => b.hall === hall && b.date === date && b.slot === slot
    );

    if (exists) {
        alert("⚠️ This hall is already booked for the selected slot.");
        return;
    }

    bookings.push({
        hall,
        date,
        slot,
        status: "Pending"
    });

    localStorage.setItem("hallBookings", JSON.stringify(bookings));
    renderBookings();
    bookingForm.reset();

    alert("✅ Booking request submitted successfully!");
});

function deleteBooking(index) {
    if (confirm("Are you sure you want to cancel this booking?")) {
        bookings.splice(index, 1);
        localStorage.setItem("hallBookings", JSON.stringify(bookings));
        renderBookings();
    }
}

renderBookings();
