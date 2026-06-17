let editingDoctorId = null;

const doctorForm = document.getElementById("doctor-form");

async function loadDoctors() {
    try {
        const response = await fetch("/doctors");
        const doctors = await response.json();

        const doctorsList = document.getElementById("doctors-list");

        doctorsList.innerHTML = "";

        doctors.forEach(doctor => {
            const li = document.createElement("li");

            li.innerHTML = `
                ${doctor.name} (${doctor.specialization})

                <button onclick="editDoctor(
                    ${doctor.id},
                    '${doctor.name}',
                    '${doctor.specialization}',
                    '${doctor.phone}'
                )">
                    Edit
                </button>

                <button onclick="deleteDoctor(${doctor.id})">
                    Delete
                </button>
            `;

            doctorsList.appendChild(li);
        });

    } catch (error) {
        console.error(error);
    }
}

async function deleteDoctor(id) {
    await fetch(`/doctors/${id}`, {
        method: "DELETE"
    });

    loadDoctors();
}

function editDoctor(id, name, specialization, phone) {
    editingDoctorId = id;

    document.getElementById("name").value = name;
    document.getElementById("specialization").value = specialization;
    document.getElementById("phone").value = phone;
}

doctorForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const doctor = {
        name: document.getElementById("name").value,
        specialization: document.getElementById("specialization").value,
        phone: document.getElementById("phone").value
    };

    if (editingDoctorId) {

        await fetch(`/doctors/${editingDoctorId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(doctor)
        });

        editingDoctorId = null;

    } else {

        await fetch("/doctors", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(doctor)
        });

    }

    doctorForm.reset();

    loadDoctors();
});

loadDoctors();