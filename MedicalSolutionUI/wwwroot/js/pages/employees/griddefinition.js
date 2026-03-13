const columnDefs = [
    { headerName: "Id", field: "id" },
    { headerName: "Name", field: "name" },
    { headerName: "Alias", field: "alias" },
    { headerName: "Last Name", field: "lastName" },
    { headerName: "Surname", field: "surName" },
    { headerName: "Status", field: "status" },
    { headerName: "Hiring Date", field: "hiringDate" },
    { headerName: "Manager Id", field: "managerId" }
];

const gridOptions = {
    columnDefs: columnDefs,
    rowData: [],
    defaultColDef: {
        sortable: true,
        filter: true,
        resizable: true
    }
};