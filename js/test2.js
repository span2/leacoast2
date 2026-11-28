data1 = Array(
    ["Welcome","index.htm"],
    ["Summary","summary.htm"],
    ["Objectives/Methodolgy","objectives.htm"],
    ["Fieldwork","fieldwork.htm"],
    ["Numerical Modelling","modelling.htm"],
    ["Publications","publication.htm"],
    ["Data (Restricted)","data/index.htm"]
    );

link1 = Array(
    ["Cardiff University","http://www.cardiff.ac.uk"],
    ["",""],
    ["Coastal Research @ CU","https://sites.cardiff.ac.uk/coastal"],
    );

function loadTable_1(data, n) {
    const tbody = document.querySelector(`#${n} tbody`);
    // Clear existing rows
    tbody.innerHTML = "";
    data.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td align="right" class="underlined"><a href="${item[1]}"> ${item[0]}</a></td>
        `;
        tbody.appendChild(row);
    });
}

const employees = [
            { id: 1, name: "John Smith", department: "Engineering" },
            { id: 2, name: "Jane Doe", department: "Finance" },
            { id: 3, name: "Mike Brown", department: "HR" }
        ];

function loadTable(data) {
    const tbody = document.querySelector("#employeeTable tbody");

    // Clear existing rows
    tbody.innerHTML = "";

    data.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.department}</td>
        `;

        tbody.appendChild(row);
    });
}



// Load data when page loads
