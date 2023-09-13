import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-add-credit',
  templateUrl: './add-credit.component.html',
  styleUrls: ['./add-credit.component.scss']
})

export class AddCreditComponent implements OnInit {
  public forms: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string;
  PID: string;
  patientID: any;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private router: Router,
    private toast: NgToastService,

  ) {}

  ngOnInit() {
    
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Credit';
        this.submitButtonTitle = 'Update';
        this.EditData(this.ID);
      }
      else {
        this.getFormFields(this.PID);
        this.title = 'Add Credit';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
      this.patientService.getCreditEditForm(ID).subscribe(response => {
      this.forms.push(response['result']);
    });
  }

  getFormFields(PID) {
    
    this.patientService.AddCreditForm(PID).subscribe(data => {
      this.forms.push(data['result']);
    });
  }


  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] =this.ID;
      // this.PID =this.PID;

      this.patientService.AddPatientCredit(data).subscribe(response => {


        if(response.hasOwnProperty('msg')){
          this.router.navigate(['/patient/show-patient-profile'],{queryParams:{PID:data['patient']}});
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
      // this.PID = this.PID
      // this.router.navigate(['/patient/patient-credit']);
      // this.patientID= JSON.parse(localStorage.getItem('patientID'));

      // this.router.navigate(['/patient/patient-credit'],{queryParams:{PID:'this.patientID'}});
      // this.router.navigate(['/patient/patient-credit'],{queryParams:{PID:data['patient']}});

      // this.router.navigateByUrl('/patient/patient-credit', { state: { PID:this.patientID  } });
      // this.router.navigateByUrl('/patient/patient-credit?PID= this.PID');

    }
    else{
      this.PID =data["patient"];
      this.patientService.AddPatientCredit(data).subscribe(response => {

        if(response.hasOwnProperty('msg')){
          this.router.navigate(['/patient/show-patient-profile'],{queryParams:{PID:data['patient']}});

          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
      // this.patientID= JSON.parse(localStorage.getItem('patientID'));
      // localStorage.removeItem('patientId');

      // localStorage.setItem('patientId',JSON.stringify(data['patient']));

      // this.router.navigate(['/patient/patient-credit'],{queryParamsHandling:'preserve'});

      // this.router.navigate(['/patient/patient-credit'],{queryParams:{PID:data['patient']}});

      // this.router.navigateByUrl('/patient/patient-credit?PID=92');
    }

    // console.log("data['patient']")
  }
  // SubmitData(data) {
  //   //
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {
  //     data["ID"] =this.ID;
  //     this.patientService.AddPatientCredit(data).subscribe(response => {
  //       //
  //       if(response.hasOwnProperty('msg')){
  //         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //       } else if(response.hasOwnProperty('err')){
  //         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //       }
  //     });
  //     localStorage.removeItem('patientId');
  //     localStorage.setItem('patientId',JSON.stringify(data['patient']));
  //     // this.router.navigate(['/patient/patient-credit'],{queryParams:{PID:'this.patientID'}});
  //     this.router.navigateByUrl('/patient/patient-credit', { state: { PID:data['patient'] , name:'Maya' } });

  //   }
  //   else{
  //     //  data["PID"] =this.PID;
  //     this.patientService.AddPatientCredit(data).subscribe(response => {
  //       if(response.hasOwnProperty('msg')){
  //         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //       } else if(response.hasOwnProperty('err')){
  //         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //       }
  //     });
  //     localStorage.removeItem('patientId');
  //     localStorage.setItem('patientId',JSON.stringify(data['patient']));
  //     this.router.navigate(['/patient/patient-credit']);
  //   }
  // }

}
