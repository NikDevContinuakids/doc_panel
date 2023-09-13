import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';

@Component({
  selector: 'app-show-invoice',
  templateUrl: './show-invoice.component.html',
  styleUrls: ['./show-invoice.component.scss']
})
export class ShowInvoiceComponent implements OnInit {
  PID: string;
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  public form5: FormGroup;
  SelectItem=true;
  SelectItem2=false;
  filterString= "";
  dueBalance;
  userType;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private router:Router,
    private fb: FormBuilder
  ) { 
    this.form5 = this.fb.group({
      selectedItem: new FormControl('all'),

    })

  }

  ngOnInit(): void {
    debugger;
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    let obj={}
    obj['PID']=this.PID
    this.patientService.getDuebalance(obj).subscribe(response=>{
     this.dueBalance=response['result'][0].DueBalance
     if(this.dueBalance){
      this.dueBalance=this.dueBalance
     }else{
      this.dueBalance=0
     }
    })
    // this.getSearchField();
     this.getPatientInvoice(this.PID);
   this.userType=localStorage.getItem('usertype')
  }

  Medicine
  change(event){
    
    let checkbox=this.form5.get('selectedItem').value;
    if(checkbox=='all'){
      this.SelectItem = true;
      this.SelectItem2 = false;
      this.getPatientInvoice(this.PID)
      // this.Medicine= 'Medicine'
  
    }else{
      this.SelectItem = false;
      this.SelectItem2 = true;
      this.getPatientInvoice(this.PID)

      // this.Medicine= 'Other item'
  
    }
    }
  // getSearchField() {
  //   this.patientService.searchCreditForm().subscribe(data => {
  //     this.searchflds.push(data['result']);
  //   });
  // }
  settleInvoice(data){
    
this.router.navigate(['/patient/dueBlanceInvoice'],{queryParams:{InvoiceNo:data,PID:this.PID}})
  }
  getPatientInvoice(PID) {
    debugger;
    if(this.SelectItem){
      this.patientService.showParticularPatientInvoice(PID).subscribe(data => {
        this.columnData = Object.keys(data['result'][0]);
        this.columnData.splice(0, 1);
        this.rowData = data['result'];
        this.rowData.forEach(x=>{
        let inputDate = new Date(x.AddDate);

        const now = new Date(); // Current date and time
        const timeDifference = now.getTime()-inputDate.getTime() ; // Difference in milliseconds
        
        const millisecondsIn24Hours = 24 * 60 * 60 * 1000;
        x.AddDate= timeDifference <= millisecondsIn24Hours;
        })
        console.log(this.rowData[0].Balance)
        this.rowData=this.rowData.map(x=>{
          x.Balance=parseInt(x.Balance)
          return x
        })
       
      });
      
    }else{
      this.patientService.showParticularPatientDueInvoice(PID).subscribe(data => {
        this.columnData = Object.keys(data['result'][0]);
        this.columnData.splice(0, 1);
        this.rowData = data['result'];
        console.log(this.rowData[0].Balance)
        this.rowData=this.rowData.map(x=>{
          x.Balance=parseInt(x.Balance)
          return x
        })
       
      });
    }
    
  }

  // searchData(data) {
  //   if (this.PID != null && this.PID != undefined && this.PID != "") {
  //     data["PID"] = this.PID;
  //   }
  //   this.patientService.searchCreditDtl(data).subscribe(response => {
  //     this.columnData = Object.keys(response['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = response['result'];
  //   });
  // }

  DeleteRow(InvoiceId) {
    ;
    let obj={}
    obj['invNo']=InvoiceId
    if (confirm("Are you sure to delete this?")) {
      this.patientService.deleteCreatedInvoice(obj).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          window.location.reload()

          this.getPatientInvoice(this.PID);
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        
      });
    }
  }
}
