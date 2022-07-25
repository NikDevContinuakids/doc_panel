import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})

export class HistoryComponent  implements OnInit {
  public forms: any[] = [];
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
        this.getFormFields();
  }

  getFormFields() {
    this.histservice.gethistorycards().subscribe(data => {
      this.forms.push(data['result']);
    });
  }
 
}   