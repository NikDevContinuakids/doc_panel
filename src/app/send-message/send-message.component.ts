import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-send-message',
  templateUrl: './send-message.component.html',
  styleUrls: ['./send-message.component.scss']
})
export class SendMessageComponent implements OnInit {
public form:FormGroup
  constructor(private fb:FormBuilder) {
    this.form=this.fb.group({
      sendMessage:new FormControl('')
    })
   }

  ngOnInit(): void {
  }
  submit(data){

  }

}
