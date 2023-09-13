import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-speech-therapy',
  templateUrl: './speech-therapy.component.html',
  styleUrls: ['./speech-therapy.component.scss']
})
export class SpeechTherapyComponent implements OnInit {
  forms:any[] = [];
  @Output() addModelHeader = new EventEmitter();

  constructor(private histservice: historyService,) { }

  ngOnInit(): void {
    this.getData();
  }

  getData(){
    
    this.histservice.getSpeechTherapyPage().subscribe(data => {
      
      this.forms.push(data['result']); 
    });
  }
  openModal(headerName){
    this.addModelHeader.emit(headerName);
  }

}
