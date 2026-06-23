const southVehicles = [
    "指揮1",
    "粕南1",
    "粕南3",
    "化学1",
    "救助1",
    "梯子1",
    "支援1",
    "救急1",
    "救急2",
    "救急7",
    "救急8"
];

const centralVehicles = [
    "指揮2",
    "粕南2",
    "粕南4",
    "粕南5",
    "化学2",
    "救助2",
    "支援2",
    "救急3",
    "救急4",
    "救急5",
    "救急6"
];

const officeVehicles = [
    "警防連絡",
    "本部査察",
    "中部査察",
    "南部査察"
];

let vehicleData =
    JSON.parse(
        localStorage.getItem("vehicleData")
    ) || {};

function saveVehicle(name) {

    vehicleData[name] = {

        status:
            document.getElementById(
                name + "_status"
            ).value,

        captain:
            document.getElementById(
                name + "_captain"
            ).value,

        driver:
            document.getElementById(
                name + "_driver"
            ).value,

        member1:
            document.getElementById(
                name + "_member1"
            ).value,

        member2:
            document.getElementById(
                name + "_member2"
            ).value

    };

    localStorage.setItem(
        "vehicleData",
        JSON.stringify(vehicleData)
    );

    alert(name + " を保存しました");
}

function createCard(name) {

    const data =
        vehicleData[name] || {};

    return `
        <div class="vehicle-card">

            <h3>${name}</h3>

            <select id="${name}_status">

                <option value="当務"
                    ${data.status === "当務" ? "selected" : ""}>
                    当務
                </option>

                <option value="招集"
                    ${data.status === "招集" ? "selected" : ""}>
                    招集
                </option>

                <option value="日勤"
                    ${data.status === "日勤" ? "selected" : ""}>
                    日勤
                </option>

                <option value="非運用"
                    ${data.status === "非運用" ? "selected" : ""}>
                    非運用
                </option>

            </select>

            <input
                type="text"
                id="${name}_captain"
                placeholder="隊長"
                value="${data.captain || ""}">

            <input
                type="text"
                id="${name}_driver"
                placeholder="機関員"
                value="${data.driver || ""}">

            <input
                type="text"
                id="${name}_member1"
                placeholder="隊員1"
                value="${data.member1 || ""}">

            <input
                type="text"
                id="${name}_member2"
                placeholder="隊員2"
                value="${data.member2 || ""}">

            <button onclick="saveVehicle('${name}')">
                保存
            </button>

        </div>
    `;
}

function renderVehicles() {

    const south =
        document.getElementById("southVehicles");

    const central =
        document.getElementById("centralVehicles");

    const office =
        document.getElementById("officeVehicles");

    if (south) {
        south.innerHTML =
            southVehicles
                .map(createCard)
                .join("");
    }

    if (central) {
        central.innerHTML =
            centralVehicles
                .map(createCard)
                .join("");
    }

    if (office) {
        office.innerHTML =
            officeVehicles
                .map(createCard)
                .join("");
    }
}

renderVehicles();