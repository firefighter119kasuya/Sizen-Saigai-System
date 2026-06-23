function loadDashboard() {

    const incidents =
        JSON.parse(
            localStorage.getItem("incidents")
        ) || [];

    const activeArea =
        document.getElementById(
            "activeIncidents"
        );

    const closedArea =
        document.getElementById(
            "closedIncidents"
        );

    if (
        !activeArea ||
        !closedArea
    ) {
        return;
    }

    activeArea.innerHTML = "";
    closedArea.innerHTML = "";

    incidents.forEach(function (incident) {

        const html =
            '<div class="incident-card">' +
            '<h3>' + incident.name + '</h3>' +
            '<p>災害種別：' + incident.type + '</p>' +
            '<p>開始：' + incident.date + '</p>' +
            '<button onclick="openIncident(' +
            incident.id +
            ')">開く</button>' +
            '</div>';

        if (
            incident.status === "進行中"
        ) {

            activeArea.innerHTML += html;

        } else {

            closedArea.innerHTML += html;

        }

    });

}

function openIncident(id) {

    localStorage.setItem(
        "currentIncident",
        id
    );

    location.href =
        "incident.html";

}

function logout() {

    localStorage.removeItem(
        "login"
    );

    location.href =
        "index.html";

}

loadDashboard();