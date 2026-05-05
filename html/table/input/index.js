function generateTables(table) {
    let val = document.getElementById(`tableinput${table}`).value;

    if (!val.includes("#")) return;

    let i1 = val.split("#");

    let rows1 = parseInt(i1[0]);
    let cols1 = parseInt(i1[1]);
    let start1 = parseInt(i1[2]);

    let table1 = document.getElementById(`table${table}`);
    let table1Html = "";

    for (let i = 0; i < rows1; i++) {
        let currRow = "<tr>";
        for (let j = 0; j < cols1; j++) {
            currRow += `<td>${(start1 + j) * (i + 1)}</td>`;
        }
        currRow += "</tr>";
        table1Html += currRow;
    }

    table1.innerHTML = table1Html;
}

function generate(){
    generateTables(1);
    generateTables(2);
}
