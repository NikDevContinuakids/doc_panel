import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-doctor-report',
  templateUrl: './doctor-report.component.html',
  styleUrls: ['./doctor-report.component.scss']
})
export class DoctorReportComponent implements OnInit {
public form:FormGroup
  constructor(private fb:FormBuilder) {
    this.form=this.fb.group({
      month: new FormControl('')
    })
   }

  ngOnInit(): void {

  }
  generate(data){
    
  }

}
