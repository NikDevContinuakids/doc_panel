import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-doctor-bank-details',
  templateUrl: './doctor-bank-details.component.html',
  styleUrls: ['./doctor-bank-details.component.scss']
})
export class DoctorBankDetailsComponent implements OnInit {
public form:FormGroup
  constructor(private fb:FormBuilder) {
    this.form=this.fb.group({
      beneficiaryName:new FormControl(''),
      accountNo:new FormControl(''),
      ifsc:new FormControl(''),
      bankName:new FormControl(''),
      branch:new FormControl(''),
      city:new FormControl(''),

    })
   }

  ngOnInit(): void {
  }

}
