import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loyalty-points',
  templateUrl: './loyalty-points.component.html',
  styleUrls: ['./loyalty-points.component.scss']
})
export class LoyaltyPointsComponent implements OnInit {
  checkDate;
  constructor() { }

  ngOnInit(): void {
    
  }
  // change2(e){
  //   this.checkDate=e.target.value
  //   this.checkDate=this.checkDate.split('-')
  //   this.checkDate=this.checkDate[2]+'/'+this.checkDate[1]+'/'+this.checkDate[0]
  // }

  columnData = [
    {
      "headername": "Date"
    },
    {
      "headername": "Item "
    },
    {
      "headername": "Points(Total Points: 0)"
    },
    {
      "headername": "Status"
    },
  ]
  rowData = [
    {
      "date":"01/11/2022",
      "item":"Item 1",
      "points":200,
      "status":"complete",

    }
  ]

}
