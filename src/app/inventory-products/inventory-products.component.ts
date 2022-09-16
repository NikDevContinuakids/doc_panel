import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-inventory-products',
  templateUrl: './inventory-products.component.html',
  styleUrls: ['./inventory-products.component.scss']
})
export class InventoryProductsComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();

  columnData:any[]=[];
  rowData:any[]=[];

 


  constructor() { }

  ngOnInit(): void {
    this.columnData=[
      {
        "headername":"Name"
      },
      {
        "headername":"Unit Type"
      },
      {
        "headername":"Qty. Available"
      },
      {
        "headername":"Qty. Consume"
      },
      {
        "headername":"Loyality %"
      }
    ]

    this.rowData=[
      {
        "Name":"Syrup",
        "uType":"Bottle",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup2",
        "uType":"Bottle",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup3",
        "uType":"Bottle",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup4",
        "uType":"Bottle",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup5",
        "uType":"Bottle",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      }
    ]
  }


  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }
  
}
