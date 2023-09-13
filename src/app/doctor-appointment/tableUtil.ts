// Commented By: Suvakanta , Date: 06/08/2022, Purpose: this component is added for exporting mat-table to EXCEL"

import * as XLSX from "xlsx";

const getFileName = (name: string) => {
  // let timeSpan = new Date().toISOString();
  let sheetName = name || "ExcelReport";
  let fileName = `${sheetName}`
  return {
    sheetName,
    fileName
  };
};
export interface Actions {
  hidden:true;
}
export class TableUtil {
  static targetTableElm: any;
  static exportTableToExcel(tableId: string, name?: string) {
    let { sheetName, fileName } = getFileName(name);
    let targetTableElm = document.getElementById(tableId);
    // this.targetTableElm.splice(0, 1);
    // alert(targetTableElm);


    // targetTableElm.splice(0, 1);
    // let ws = XLSX.utils.table_to_sheet(targetTableElm, <XLSX.Table2SheetOpts>{
    //    sheet: sheetName
    // });

    // let objs = Object.keys(ws).map(x=> {
    //   if(ws[x]['v'] == 'Actions')
    //     return x;
    //   else
    //     return '';
    //   });
    //   objs = objs.filter(v=>v!='');
    //   delete (ws[objs[0]]);


    let wb = XLSX.utils.table_to_book(targetTableElm, <XLSX.Table2SheetOpts>{
      sheet: sheetName
    });
    // let ws = XLSX.utils.deleteColumns:true;
    // alert(wb)
    // let obj = Object.keys(wb).map(x=> {
    //   if(wb[x]['v'] == 'Actions')
    //     return x;
    //   else
    //     return '';
    //   });
    //   obj = obj.filter(v=>v!='');
    //   delete (wb[obj[0]]);
    // XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    // XLSX.utils.book_append_sheet(wb, wb, 'Sheet1');
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  }

  // static exportArrayToExcel(arr: any[], name?: string) {
  //   let { sheetName, fileName } = getFileName(name);
  //   var wb = XLSX.utils.book_new();
  //   var ws = XLSX.utils.json_to_sheet(arr);
  //   XLSX.utils.book_append_sheet(wb, ws, sheetName);
  //   XLSX.writeFile(wb, `${fileName}.xlsx`);
  // }
}










// const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.table.nativeElement);
// delete (ws['O1'])
// /* O1 is your Column in Excel*/

// const wb: XLSX.WorkBook = XLSX.utils.book_new();
// XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
// /* save file */
// XLSX.writeFile(wb, 'SheetTest.xlsx');
