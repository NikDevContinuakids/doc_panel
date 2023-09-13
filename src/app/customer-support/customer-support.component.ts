import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-customer-support',
  templateUrl: './customer-support.component.html',
  styleUrls: ['./customer-support.component.scss']
})
export class CustomerSupportComponent implements OnInit {
public form:FormGroup;
  constructor(private fb:FormBuilder) {
    this.form=this.fb.group({
      textData:new FormControl('')
    })
   }

  ngOnInit(): void {
  }
  send(data){

  }

}
