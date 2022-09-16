import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-inventory-consumables',
  templateUrl: './inventory-consumables.component.html',
  styleUrls: ['./inventory-consumables.component.scss']
})
export class InventoryConsumablesComponent implements OnInit {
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
        "Name":"Mindfull Syrup",
        "uType":"Bottle",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup2",
        "uType":"Bottle2",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup3",
        "uType":"Bottle3",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup4",
        "uType":"Bottle4",
        "qtyAvailable":0,
        "qtyConsume":5,
        "loyality":0
      },
      {
        "Name":"Syrup5",
        "uType":"Bottle5",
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
