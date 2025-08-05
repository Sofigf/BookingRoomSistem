const API_URL = "https://script.google.com/macros/s/AKfycbwUfIRZicuUJzkDiRLUYumvJQ9H9m4z6US1uLmQCEuqidhTN2qPqkC9nCuO2QLHA_jr/execc"; // Ganti URL ini!

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const form = e.target;
  const data = {
    date: form.date.value,
    slot: form.slot.value,
    room: form.room.value,
    bookedBy: form.bookedBy.value,
    email: form.email.value,
    department: form.department.value,
    purpose: form.purpose.value
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" }
    });

    const result = await res.json();
    if (result.success) {
      alert("Booking submitted!");
      loadBookings();
      form.reset();
    } else {
      throw new Error(result.error);
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
});

async function loadBookings() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    const container = document.getElementById("bookingList");
    if (!data.length) {
      container.innerHTML = "No bookings.";
      return;
    }

    let html = "<table border='1'><tr><th>Date</th><th>Time Slot</th><th>Room</th><th>Booked By</th><th>Department</th><th>Purpose</th><th>Status</th></tr>";
    data.forEach(row => {
      html += `<tr>
        <td>${new Date(row.date).toLocaleDateString()}</td>
        <td>${row.timeSlot}</td>
        <td>${row.room}</td>
        <td>${row.bookedBy}</td>
        <td>${row.department}</td>
        <td>${row.purpose}</td>
        <td>${row.status}</td>
      </tr>`;
    });
    html += "</table>";
    container.innerHTML = html;
  } catch (err) {
    document.getElementById("bookingList").innerText = "Failed to load data.";
  }
}

window.onload = loadBookings;
