import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-patient-examination',
  templateUrl: './patient-examination.component.html',
  styleUrls: ['./patient-examination.component.scss']
})

export class PatientExaminationComponent  implements OnInit {
  @Output() addModelHeader = new EventEmitter();
  public forms: any[] = [];
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
        this.getFormFields();
  }

  getFormFields() {
    this.histservice.getExaminationPage().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }
}

