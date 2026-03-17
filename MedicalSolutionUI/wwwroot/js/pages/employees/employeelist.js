document.addEventListener("DOMContentLoaded", async function () {
    const gridDiv = document.querySelector("#myGrid");

    const api = agGrid.createGrid(gridDiv, gridOptions);

    try {
        const response = await fetch("https://medicalsolutionbackenddaniel.azurewebsites.net/api/Employee/GetAll");
        const data = await response.json();

        api.setGridOption("rowData", data);
    } catch (error) {
        console.error("Error loading employees:", error);
    }
});