let dispatches =
    JSON.parse(
        localStorage.getItem("dispatches")
    ) || [];

function saveData() {

    localStorage.setItem(
        "dispatches",
        JSON.stringify(dispatches)
    );

}

function dispatchVehicle() {

    const disaster =
        document.getElementById("disaster").value;

    const location =
        document.getElementById("location").value;

    const vehicle =
        document.getElementById("vehicle").value;

    dispatches.push({

        time:
            new Date().toLocaleString(),

        disaster,
        location,
        vehicle,

        status: "出向"

    });

    saveData();

    renderTable();

}

function updateStatus(index, status) {

    dispatches[index].status = status;

    saveData();

    renderTable();

}

function renderTable() {

    const table =
        document.getElementById("dispatchTable");

    table.innerHTML = "";

    dispatches.forEach((item, index) => {

        table.innerHTML += `
        <tr>

            <td>${item.time}</td>

            <td>${item.disaster}</td>

            <td>${item.location}</td>

            <td>${item.vehicle}</td>

            <td class="${getStatusClass(item.status)}">
    ${item.status}
</td>

            <td>

                <button onclick="updateStatus(${index}, '現着')">
                    現着
                </button>

                <button onclick="updateStatus(${index}, '引揚')">
                    引揚
                </button>

                <button onclick="updateStatus(${index}, '帰署')">
                    帰署
                </button>

            </td>

        </tr>
        `;

    });

}

renderTable();
function getStatusClass(status){

    if(status === "出向"){
        return "status-dispatch";
    }

    if(status === "現着"){
        return "status-arrive";
    }

    if(status === "引揚"){
        return "status-return";
    }

    if(status === "帰署"){
        return "status-home";
    }

    return "";
}