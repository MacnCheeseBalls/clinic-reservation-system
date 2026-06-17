let editingPatientId = null;

async function loadPatients() {
    try {
        const response = await fetch("/patients");
        const patients = await response.json();

        const patientsList = document.getElementById("patients-list");

        patientsList.innerHTML = "";

        patients.forEach(patient => {
            const li = document.createElement("li");

            li.innerHTML = `
                ${patient.name} (${patient.age} tahun)

                <button onclick="editPatient(${patient.id},
                    '${patient.name}',
                    '${patient.age}',
                    '${patient.gender}',
                    '${patient.phone}')">
                    Edit
                </button>

                <button onclick="deletePatient(${patient.id})">
                    Delete
                </button>
            `;

            patientsList.appendChild(li);
        });

    } catch (error) {
        console.error(error);
    }
}

async function deletePatient(id) {
    await fetch(`/patients/${id}`, {
        method: "DELETE"
    });

    loadPatients();
}

function editPatient(id, name, age, gender, phone) {
    editingPatientId = id;

    document.getElementById("name").value = name;
    document.getElementById("age").value = age;
    document.getElementById("gender").value = gender;
    document.getElementById("phone").value = phone;
}

loadPatients();

const patientForm = document.getElementById("patient-form");

patientForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const patient = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        phone: document.getElementById("phone").value
    };

    if (editingPatientId) {

        await fetch(`/patients/${editingPatientId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(patient)
        });

        editingPatientId = null;

    } else {

        await fetch("/patients", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(patient)
        });

    }

    patientForm.reset();

    loadPatients();
});