import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-practice-details',
  templateUrl: './doctor-practice-details.component.html',
  styleUrls: ['./doctor-practice-details.component.scss']
})
export class DoctorPracticeDetailsComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle = 'Submit';
  myFiles: any[] = [];
  formData: any;
  id: any;


  constructor(private doctorService: DoctorService,
    private route: ActivatedRoute,
    private router: Router,
    private toast: NgToastService,) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.id = params['ID'];
      } else {
        this.router.navigate(['/doctor-details']);
      }
    });
    this.getFields();
  }

  getFields() {
    this.doctorService.getDoctorPracticeForm(this.id).subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {
    let fileFormate = '';
    let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) {
    if (this.id) {
      this.formData = new FormData();
      // doctor id for prectice details
      this.formData.append('DoctorID', this.id);
      this.formData.append("data", JSON.stringify(data));
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
      }
      this.doctorService.submitPracticeData(this.formData).subscribe((response) => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    } else {
      this.toast.error({detail:"Error Message",summary:'Incorrect Route',duration:ApiService.PopupTimeout});
    }
  }
}

