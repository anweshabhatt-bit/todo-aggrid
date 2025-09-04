// import React from 'react';
// import { AgGridReact } from 'ag-grid-react';
// import { ModuleRegistry } from 'ag-grid-community';
// import { ClientSideRowModelModule } from 'ag-grid-community';
// import { RowDragModule } from 'ag-grid-community';


// import { UndoRedoEditModule } from 'ag-grid-community';

// import 'ag-grid-community/styles/ag-grid.css';
// import 'ag-grid-community/styles/ag-theme-alpine.css';

// ModuleRegistry.registerModules([
//   ClientSideRowModelModule,
//   RowDragModule,
//   UndoRedoEditModule,
// ]);

// function Summary({ tasks, updateTask, deleteTask }) {
//   const columns = [
//     {
//       headerName: 'Date',
//       field: 'date',
//       flex: 3,
//       rowDrag: true,
//       rowDragManaged: true,
//       suppressMoveWhenRowDragging: true,
//       valueFormatter: (p) =>
//         p.value ? new Date(p.value).toLocaleDateString() : '',
//     },
//     {
//       headerName: 'Task Name',
//       field: 'task',
//       flex: 6,
//       editable: true,
//     },
//     {
//       headerName: 'Actions',
//       field: 'id',
//       flex: 2,
//       cellRenderer: (params) => (
//         <button onClick={() => deleteTask(params.value)}>Delete Task</button>
//       ),
//     },
//   ];

//   const onCellValueChanged = (params) => {
    
//     updateTask(params.data.id, { task: params.newValue });
//   };

//   return (
//     <div
//       className="ag-theme-alpine"
//       style={{ height: 400, width: 600, margin: '10px' }}
//     >
//       <AgGridReact
//         rowData={tasks}               
//         columnDefs={columns}
//         onCellValueChanged={onCellValueChanged}
//         undoRedoCellEditing={true}
//         undoRedoCellEditingLimit={15}
//         rowDragManaged={true}
//         animateRows={true}
//       />
//     </div>
//   );
// }

// export default Summary;


// import React from "react";
// import { AgGridReact } from "ag-grid-react";
// import { ModuleRegistry } from "ag-grid-community";
// import { ClientSideRowModelModule } from "ag-grid-community";
// import { TextEditorModule } from "ag-grid-community";
// import { EditCoreModule } from "ag-grid-community";

// import "ag-grid-community/styles/ag-grid.css";
// import "ag-grid-community/styles/ag-theme-alpine.css";

// ModuleRegistry.registerModules([
//   ClientSideRowModelModule,
//   TextEditorModule,
//   EditCoreModule,
// ]);

// function Summary({ tasks, updateTask, deleteTask }) {
//   const columns = [
//     {
//       headerName: "Date",
//       field: "date",
//       flex: 3,
//       valueFormatter: (p) =>
//         p.value ? new Date(p.value).toLocaleDateString() : "",
//     },
//     {
//       headerName: "Task Name",
//       field: "task",
//       flex: 6,
//       editable: true, 
//     },
//     {
//       headerName: "Actions",
//       field: "id",
//       flex: 2,
//       cellRenderer: (params) => (
//         <button onClick={() => deleteTask(params.value)}>Delete Task</button>
//       ),
//     },
//   ];

//   const onCellValueChanged = (params) => {
//     updateTask(params.data.id, { task: params.newValue });
//   };

//   return (
//     <div
//       className="ag-theme-alpine"
//       style={{ height: 400, width: 600, margin: "10px" }}
//     >
//       <AgGridReact
//         rowData={tasks}
//         columnDefs={columns}
//         onCellValueChanged={onCellValueChanged}
//       />
//     </div>
//   );
// }

// export default Summary;


import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry } from 'ag-grid-community';
import { ClientSideRowModelModule } from 'ag-grid-community';
import { RowDragModule } from 'ag-grid-community';
import { TextEditorModule } from 'ag-grid-community'; 

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  RowDragModule,
  TextEditorModule, 
]);

function Summary({ tasks, updateTask, deleteTask }) {
  const columns = [
    {
      headerName: 'Date',
      field: 'date',
      flex: 3,
      rowDrag: true,
      rowDragManaged: true,
      suppressMoveWhenRowDragging: true,
    sortable: false,
      valueFormatter: (p) =>
        p.value ? new Date(p.value).toLocaleDateString() : '',
    },
    {
      headerName: 'Task Name',
      field: 'task',
      flex: 6,
      editable: true, 
    },
    {
      headerName: 'Actions',
      field: 'id',
      flex: 2,
      cellRenderer: (params) => (
        <button onClick={() => deleteTask(params.value)}>Delete Task</button>
      ),
    },
  ];

  const onCellValueChanged = (params) => {
    updateTask(params.data.id, { task: params.newValue });
  };

  return (
    <div
      className="ag-theme-alpine"
      style={{ height: 400, width: 600, margin: '10px' }}
    >
      <AgGridReact
        rowData={tasks}
        columnDefs={columns}
        onCellValueChanged={onCellValueChanged}
        rowDragManaged={true}
        animateRows={true}
        sortable={false}
      />
    </div>
  );
}

export default Summary;
