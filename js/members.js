let members =
JSON.parse(
localStorage.getItem("members")
) || [];

function saveMembers() {

```
localStorage.setItem(
    "members",
    JSON.stringify(members)
);
```

}

function addMember() {

```
const staffNo =
    document.getElementById("staffNo").value;

const memberName =
    document.getElementById("memberName").value;

const department =
    document.getElementById("department").value;

const rank =
    document.getElementById("rank").value;

members.push({

    staffNo,
    memberName,
    department,
    rank

});

saveMembers();

renderMembers();
```

}

function deleteMember(index) {

```
members.splice(index, 1);

saveMembers();

renderMembers();
```

}

function renderMembers() {

```
const table =
    document.getElementById("memberTable");

table.innerHTML = "";

members.forEach((member, index) => {

    table.innerHTML += `
```

<tr>

<td>${member.staffNo}</td>

<td>${member.memberName}</td>

<td>${member.department}</td>

<td>${member.rank}</td>

<td>
<button onclick="deleteMember(${index})">
削除
</button>
</td>

</tr>
`;

```
});
```

}

renderMembers();
