import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})

export class HistoryComponent  implements OnInit {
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
    this.histservice.gethistorycards().subscribe(data => {
      this.forms.push(data['result']);
      // this.forms.push([
      //   {
      //     "type": "box",
      //     "name": "visitreason",
      //     "formControlName": "visitreason",
      //     "label": "Reason For Visit",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-question-octagon-fill",
      //     "path": "/doctor/visit-reason"
      //   },
      //   {
      //     "type": "box",
      //     "name": "pasthistory",
      //     "formControlName": "pasthistory",
      //     "label": "Past History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-card-checklist",
      //     "path": "/doctor/patient-past-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "prenatalhistory",
      //     "formControlName": "prenatalhistory",
      //     "label": "Prenatal History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-person-lines-fill",
      //     "path": "/doctor/prenatal-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "birthhistory",
      //     "formControlName": "birthhistory",
      //     "label": "Birth History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-list-check",
      //     "path": "/doctor/patient-birth-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "develophistory",
      //     "formControlName": "develophistory",
      //     "label": "Developmental History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-graph-up-arrow",
      //     "path": "/doctor/developmental-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "speechhistory",
      //     "formControlName": "speechhistory",
      //     "label": "Speech Development History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-soundwave",
      //     "path": "/doctor/speech-development-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "socialhistory",
      //     "formControlName": "socialhistory",
      //     "label": "Social History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-people-fill",
      //     "path": "/doctor/social-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "medicalhistory",
      //     "formControlName": "medicalhistory",
      //     "label": "Medical History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-heart-pulse",
      //     "path": "/doctor/medical-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "familyhistory",
      //     "formControlName": "familyhistory",
      //     "label": "Family History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-house-door-fill",
      //     "path": "/doctor/family-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "educationhistory",
      //     "formControlName": "educationhistory",
      //     "label": "Education History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-book",
      //     "path": "/doctor/education-history"
      //   },
      //   {
      //     "type": "box",
      //     "name": "stutteringhistory",
      //     "formControlName": "stutteringhistory",
      //     "label": "Stuttering History",
      //     "align": null,
      //     "value": "",
      //     "className": "bi bi-card-list",
      //     "path": "/doctor/stuttering-history"
      //   }
      // ]);
    });
  }

  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }
}
