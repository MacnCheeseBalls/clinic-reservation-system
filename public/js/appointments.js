let editingAppointmentId = null;

const appointmentForm = document.getElementById("appointment-form");

async function loadPatients() {
    const response = await fetch("/patients");
    const patients = await response.json();

    const patientSelect = document.getElementById("patient_id");

    patientSelect.innerHTML =
        '<option value="">Select Patient</option>';

    patients.forEach(patient => {
        patientSelect.innerHTML += `
            <option value="${patient.id}">
                ${patient.name}
            </option>
        `;
    });
}

async function loadDoctors() {
    const response = await fetch("/doctors");
    const doctors = await response.json();

    const doctorSelect = document.getElementById("doctor_id");

    doctorSelect.innerHTML =
        '<option value="">Select Doctor</option>';

    doctors.forEach(doctor => {
        doctorSelect.innerHTML += `
            <option value="${doctor.id}">
                ${doctor.name}
            </option>
        `;
    });
}

async function loadAppointments() {

    const response = await fetch("/appointments");
    const appointments = await response.json();

    const appointmentsList =
        document.getElementById("appointments-list");

    appointmentsList.innerHTML = "";

    appointments.forEach(appointment => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${appointment.patient_name}
            -
            ${appointment.doctor_name}
            -
            ${appointment.appointment_date}

            <br>

            Complaint:
            ${appointment.complaint}

            <br>

            Status:
            ${appointment.status}

            <br>

            <button onclick="editAppointment(
                ${appointment.id},
                ${appointment.patient_id},
                ${appointment.doctor_id},
                '${appointment.appointment_date}',
                '${appointment.complaint}',
                '${appointment.status}'
            )">
                Edit
            </button>

            <button onclick="deleteAppointment(${appointment.id})">
                Delete
            </button>
        `;

        appointmentsList.appendChild(li);
    });
}

async function deleteAppointment(id) {

    await fetch(`/appointments/${id}`, {
        method: "DELETE"
    });

    loadAppointments();
}

function editAppointment(
    id,
    patientId,
    doctorId,
    appointmentDate,
    complaint,
    status
) {

    editingAppointmentId = id;

    document.getElementById("patient_id").value =
        patientId;

    document.getElementById("doctor_id").value =
        doctorId;

    document.getElementById("appointment_date").value =
        appointmentDate;

    document.getElementById("complaint").value =
        complaint;

    document.getElementById("status").value =
        status;
}

appointmentForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const appointment = {
        patient_id:
            document.getElementById("patient_id").value,

        doctor_id:
            document.getElementById("doctor_id").value,

        appointment_date:
            document.getElementById("appointment_date").value,

        complaint:
            document.getElementById("complaint").value,

        status:
            document.getElementById("status").value
    };

    if (editingAppointmentId) {

        await fetch(`/appointments/${editingAppointmentId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                patient_id:
                    document.getElementById("patient_id").value,

                doctor_id:
                    document.getElementById("doctor_id").value,

                appointment_date:
                    document.getElementById("appointment_date").value,

                complaint:
                    document.getElementById("complaint").value,

                status:
                    document.getElementById("status").value
            })
        });

        editingAppointmentId = null;

    } else {

        await fetch("/appointments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                patient_id:
                    document.getElementById("patient_id").value,

                doctor_id:
                    document.getElementById("doctor_id").value,

                appointment_date:
                    document.getElementById("appointment_date").value,

                complaint:
                    document.getElementById("complaint").value,

                status:
                    document.getElementById("status").value
            })
        });

    }

    appointmentForm.reset();

    loadAppointments();
});

loadPatients();
loadDoctors();
loadAppointments();