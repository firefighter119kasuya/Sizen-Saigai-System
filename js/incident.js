function closeIncident() {

    const currentIncidentId =
        localStorage.getItem(
            "currentIncident"
        );

    if (!currentIncidentId) {

        alert(
            "現在の事案が見つかりません"
        );

        return;
    }

    let incidents =
        JSON.parse(
            localStorage.getItem(
                "incidents"
            )
        ) || [];

    let found = false;

    incidents.forEach(function(item){

        if (
            String(item.id) ===
            String(currentIncidentId)
        ) {

            item.status = "終了";

            item.endDate =
                new Date()
                .toLocaleString();

            found = true;

        }

    });

    localStorage.setItem(
        "incidents",
        JSON.stringify(incidents)
    );

    if (!found) {

        alert(
            "事案データが見つかりません"
        );

        return;

    }

    localStorage.removeItem(
        "currentIncident"
    );

    alert(
        "事案を終了しました"
    );

    location.href =
        "dashboard.html";

}