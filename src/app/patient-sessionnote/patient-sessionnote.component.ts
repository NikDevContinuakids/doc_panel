import { Component, OnInit } from '@angular/core';
import { SessionNoteService } from '../common/services/session-note.service';


@Component({
  selector: 'app-patient-sessionnote',
  templateUrl: './patient-sessionnote.component.html',
  styleUrls: ['./patient-sessionnote.component.scss']
})
export class PatientSessionnoteComponent implements OnInit {

  public forms: any[] = [];
  title:string;
  constructor(
    private SessionnotesService: SessionNoteService,
    
    ) { }

  ngOnInit() {
    
    this.title = 'Session Note';
    this.getFormFields();

  }
  getFormFields() {
    this.SessionnotesService.getSessionNoteFormbox().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }

}
