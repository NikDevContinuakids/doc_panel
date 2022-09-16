import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  public forms: any[] = [];


  constructor( private histservice: historyService,
    private route: ActivatedRoute) { }
  
  columnData :any[] = [];
  rowData :any[] = [];

  ngOnInit(): void {

    this.columnData= [
      {
        "headername":"Service Name"
      },
      {
        "headername":"Continua Kids"
      },
      {
        "headername":"Category"
      },
      {
        "headername":"Fee"
      },
      {
        "headername":"Duration"
      },
      {
        "headername":"Active"
      },
      // {
      //   "headername":"View"
      // }
    ]
    this.rowData= [
      {
        "rowName":"s Name"
      },
      {
        "rowName":"ds Kids"
      },
      {
        "rowName":"tdg"
      },
      {
        "rowName":"di"
      },
      {
        "rowName":"kwj"
      },
      {
        "rowName":"hj"
      },
      {
        "rowName":"Active"
      },
      {
        "rowName":"hello"
      }
    ]
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }
}
