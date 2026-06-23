let dispatches =
    JSON.parse(
        localStorage.getItem("dispatches")
    ) || [];

function renderHistory(data) {

    const table =
        document.getElementById("historyTable");

    table.innerHTML = "";

    data.forEach(item => {

        table.innerHTML += `
        <tr>
            <td>${item.time}</td>
            <td>${item.disaster}</td>
            <td>${item.location}</td>
            <td>${item.vehicle}</td>
            <td>${item.status}</td>
        </tr>
        `;

    });

}

function searchHistory() {

    const keyword =
        document.getElementById("keyword")
        .value
        .toLowerCase();

    const result =
        dispatches.filter(item =>

            item.disaster
                .toLowerCase()
                .includes(keyword)

            ||

            item.location
                .toLowerCase()
                .includes(keyword)

            ||

            item.vehicle
                .toLowerCase()
                .includes(keyword)

        );

    renderHistory(result);

}

renderHistory(dispatches);