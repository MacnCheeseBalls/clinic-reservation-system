async function loadDashboard() {

    const patients =
        await (await fetch("/patients")).json();

    const doctors =
        await (await fetch("/doctors")).json();

    const appointments =
        await (await fetch("/appointments")).json();

    document.getElementById("patient-count")
        .textContent = patients.length;

    document.getElementById("doctor-count")
        .textContent = doctors.length;

    document.getElementById("appointment-count")
        .textContent = appointments.length;
}

loadDashboard();