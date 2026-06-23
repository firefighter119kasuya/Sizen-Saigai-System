function createIncident() {

    const incidents =
        JSON.parse(
            localStorage.getItem("incidents")
        ) || [];

    const incident = {

        id: Date.now(),

        name:
            document.getElementById(
                "incidentName"
            ).value,

        type:
            document.getElementById(
                "incidentType"
            ).value,

        date:
            document.getElementById(
                "incidentDate"
            ).value,

        memo:
            document.getElementById(
                "incidentMemo"
            ).value,

        status: "進行中",

        vehicles: [],

        dispatches: [],

        members: []

    };

    incidents.push(incident);

    localStorage.setItem(
        "incidents",
        JSON.stringify(incidents)
    );

    localStorage.setItem(
        "currentIncident",
        incident.id
    );

    alert("事案を開始しました");

    location.href =
        "dashboard.html";

}
function closeIncident() {

    const result =
        confirm(
            "事案を終了しますか？"
        );

    if (!result) {
        return;
    }

    const currentIncidentId =
        localStorage.getItem(
            "currentIncident"
        );

    let incidents =
        JSON.parse(
            localStorage.getItem(
                "incidents"
            )
        ) || [];

    incidents.forEach(function(item){

        if (
            String(item.id) ===
            String(currentIncidentId)
        ) {

            item.status = "終了";

            item.endDate =
                new Date()
                .toLocaleString();

        }

    });

    localStorage.setItem(
        "incidents",
        JSON.stringify(incidents)
    );

    alert(
        "事案を終了しました"
    );

    location.href =
        "dashboard.html";

}