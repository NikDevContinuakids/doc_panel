import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();

  columnData:any[]=[];
  // rowData:any[] = [];
  constructor() { }

  ngOnInit(): void {
    this.columnData=[
      {
        "headername":"Item name"
      },
      {
        "headername":"Item Type"
      },
      {
        "headername":"Validations"
      },
      {
        "headername":"MRP"
      },
      {
        "headername":"Discount"
      }
    ]
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }

}
