import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-partner-org-invoice',
  templateUrl: './partner-org-invoice.component.html',
  styleUrls: ['./partner-org-invoice.component.scss']
})
export class PartnerOrgInvoiceComponent implements OnInit {
public form:FormGroup
AID;
partnerOrg;
OrgName;
submitted=false
serviceName;
totalFee;
PID;
forms3:any[]=[]

prepaidBalance
  constructor(private fb:FormBuilder,private router:Router, private toast: NgToastService, private historyService:historyService,private route:ActivatedRoute) {
    this.form = this.fb.group({   
      serviceName:new FormControl('',Validators.required),
      totalFee:new FormControl('',Validators.required),
      totalPayable:new FormControl('',Validators.required),
      paidByPartner: new FormControl(0,Validators.required),
      paidByPatient:new FormControl(0),
      dueBalance:new FormControl(0),
      settleCheckBox:new FormControl(''),
      settleByCenter:new FormControl(0),
      cash: new FormControl(0,Validators.required),
      // cashCheckbox: new FormControl(''),
      card:new FormControl(0,Validators.required),
      cheque:new FormControl(0,Validators.required),
      online:new FormControl(0,Validators.required),
      upi:new FormControl(0,Validators.required),
      prepaid:new FormControl(0,Validators.required),
      bankName:new FormControl(''),
      cardType:new FormControl(''),
      lastDigits: new FormControl(''),
      comments:new FormControl(''),
    
    });
   }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params=>{
      this.AID=params['AID']
      this.partnerOrg=params['partnerOrg']
      this.OrgName=params['OrgName']
      this.PID=params['PID']
    })
    this.getDetails()
    this.getPreapiad()
    this.getDropdown()
  }
  change1(e){
    let paidByPartner=parseInt(e.target.value)
    let paidByPatient=parseInt(this.totalFee)-paidByPartner
    this.form.patchValue({
      paidByPatient:paidByPatient,
      dueBalance:0,
      settleByCenter:0,
      settleCheckBox:false
    })
  }
  change2(e){
    let paidByPatient=parseInt(e.target.value)
    let paidByPartner=parseInt(this.form.get('paidByPartner').value)
    let dueBalance=parseInt(this.totalFee)-paidByPatient-paidByPartner
    this.form.patchValue({
      dueBalance:dueBalance,
      
    })
  }
  settle(e){
    debugger;
if(e.target.checked==true){
  let dueBalance=parseInt(this.form.get('dueBalance').value)
  let paidByPatient=parseInt(this.form.get('paidByPatient').value)

  this.form.patchValue({
    dueBalance:0,
    settleByCenter:dueBalance?dueBalance:paidByPatient,
    
  })
  if(!dueBalance){
    this.form.patchValue({
      paidByPatient:0,
      
    })
  }
}else{
  let dueBalance=parseInt(this.form.get('settleByCenter').value)

  this.form.patchValue({
    dueBalance:dueBalance,
    settleByCenter:0,
  })
}
  }
  getPreapiad(){
    
    let obj={}
    obj['PID']=this.PID
    this.historyService.getPrepaidbalance(obj).subscribe(response=>{
this.prepaidBalance=response['result'][0].Prepaid
    })
  }
  getDropdown(){
    this.historyService.getDropdownForInvoice().subscribe(data=>{
      this.forms3.push(data['result']);
    });
  }
  getDetails(){
    
    let obj={}
    obj['AID']=this.AID
    obj['partnerOrg']=this.partnerOrg
  this.historyService.CreateInvoiceForPartnerOrg(obj).subscribe(data=>{
    this.serviceName=data['result'][0].MS_CategoryName
    this.totalFee=data['result'][0].MSP_Fee
    this.form.patchValue({
      serviceName:this.serviceName,
      totalFee:this.totalFee,
      totalPayable:this.totalFee
    })
  })
}
submitData(data){

  let obj={
    
  }
 
  obj['serviceName']=data.serviceName
  obj['totalPayable']=data.totalPayable 
  obj['invoiceTotal']=data.totalFee
  obj['PaidByPartner']=data.paidByPartner 
  obj['PaidByPatient']=data.paidByPatient
  obj['cash']=data.cash
  obj['card']=data.card
  obj['online']=data.cheque
  obj['upi']=data.online
  obj['cheque']=data.upi
  obj['prepaid']=data.prepaid
  obj['Pid']=this.PID
  obj['AID']=this.AID
  obj['PartnerId']=this.partnerOrg
  obj['bankName']=data.bankName
  obj['cardType']=data.cardType
  obj['lastDigits']=data.lastDigits
  obj['comments']=data.comments
  obj['partnerName']=this.OrgName
  obj['dueBalance']=data.dueBalance
  obj['CenterSettle']=data.settleByCenter
  this.submitted=true
  if(this.form.valid){
    if(data.prepaid<=this.prepaidBalance){
      this.historyService.addPartnerInvoice(obj).subscribe(response=>{
        if (response.msg) {
          this.router.navigate(['/doctor-appointment']);
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }  

      })
    }else{
      this.toast.error({ detail: "Error Message", summary:"Prepaid balance not available", duration: ApiService.PopupTimeout });
    }
   
  }
 
}

}
