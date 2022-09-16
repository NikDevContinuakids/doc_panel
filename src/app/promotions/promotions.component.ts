import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.scss']
})
export class PromotionsComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();

  columnData :any[] = [];
  rowData :any[] = [];


  constructor() { }

  ngOnInit(): void {
    this.columnData= [
      {
        "headername":"Image"
      },
      {
        "headername":"Name"
      },
      {
        "headername":"Tag Line"
      },
      {
        "headername":"Valid From"
      },
      {
        "headername":"Valid Till"
      },
      {
        "headername":"Active"
      },
      {
        "headername":"Display"
      },
      {
        "headername":"Details"
      }
    ]
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }


}
