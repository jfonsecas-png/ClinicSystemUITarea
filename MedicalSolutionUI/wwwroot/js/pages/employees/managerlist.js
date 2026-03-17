document.addEventListener("DOMContentLoaded", async function () {
    const gridDiv = document.querySelector("#myGrid");

    const api = agGrid.createGrid(gridDiv, gridOptions);

    try {
        const response = await fetch("https://medicalsolutionbackenddaniel.azurewebsites.net/api/Employee/GetAll");
        const data = await response.json();

        const managers = data.filter(employee => employee.managerId === null);

        api.setGridOption("rowData", managers);

    } catch (error) {
        console.error("Error loading managers:", error);
    }
});