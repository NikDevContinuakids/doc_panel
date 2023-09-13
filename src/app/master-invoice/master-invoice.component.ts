import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-master-invoice',
  templateUrl: './master-invoice.component.html',
  styleUrls: ['./master-invoice.component.scss']
})
export class MasterInvoiceComponent implements OnInit {
  invId;
  showSpinner=false;
  patientName;
  doctorName;
  dob;
  patientId;
  invoiceNo;
  invoiceDate;
  serviceName;
  fee;
  cgst;
  sgst;
  subTotal;
  amountPaid;
  balanceAmount;
  discountPercent;
  Cash;
  Card;
  Online;
  Prepaid;
  Upi;
  Cheque;
  PaidByPartner
  CardNumber;
  CardType;
  Comments;
  PartnerOrgName;
  invoiceInfo:any[]=[];
  showCardDetails=false
  AID;
  PID;
  routingUrl=false
  routingUrl2=true
  paymentMode;
  constructor(private route:ActivatedRoute,private doctorservice:DoctorService) { }

  ngOnInit(): void {
    this.PID=localStorage.getItem('routingPID');

    this.route.queryParams.subscribe(params=>{

      this.invId=params['invId']
      this.AID=params['Id']
if(this.AID){
  this.routingUrl=true
  this.routingUrl2=false
}else{
  this.routingUrl=false
  this.routingUrl2=true
}
    })

    this.invoiceData()

  }
  checkData;
  invoiceData(){
    debugger;
    let obj ={
      invId:this.invId
    }
    this.doctorservice.getDetailedViewInvoice(obj).subscribe((response)=>{
      console.log(response)
      this.invoiceInfo=response['result']['0']
      this.patientName=this.invoiceInfo['Name']
      this.dob=this.invoiceInfo['DOB']
      this.paymentMode=this.invoiceInfo['PaymentMode']
      this.patientId=this.invoiceInfo['UHID']
      this.doctorName=this.invoiceInfo['doctorName']
      this.invoiceNo=this.invoiceInfo['InvoiceNo']
      this.invoiceDate=this.invoiceInfo['Date']
      this.serviceName=this.invoiceInfo['ServiceName']
      this.fee=this.invoiceInfo['InvoiceTotal']
      this.cgst=this.invoiceInfo['CGST']
      this.sgst=this.invoiceInfo['SGST']
      this.subTotal=this.invoiceInfo['TotalPayable']
      this.amountPaid=this.invoiceInfo['AmountPaid']
      this.balanceAmount=this.invoiceInfo['DueBalance']
      this.discountPercent=this.invoiceInfo['discountPercent']
      this.Cash=parseInt(this.invoiceInfo['Cash'])
      this.Card=parseInt(this.invoiceInfo['Card'])
      this.Online=parseInt(this.invoiceInfo['Online'])
      this.Prepaid=parseInt(this.invoiceInfo['Prepaid'])
      this.Upi=parseInt(this.invoiceInfo['Upi'])
      this.Cheque=parseInt(this.invoiceInfo['Cheque'])
      this.PaidByPartner=this.invoiceInfo['PaidByPartner']
      this.PartnerOrgName=this.invoiceInfo['PartnerOrgName']
      this.discountPercent=this.invoiceInfo['discountPercent']
      this.CardNumber=this.invoiceInfo['lastDigits']
      this.CardType=this.invoiceInfo['CardType']
      this.Comments=this.invoiceInfo['Comments']

      if(this.CardType && this.CardNumber){
        this.showCardDetails=true
      }else{
        this.showCardDetails=false
      }
      if(this.balanceAmount){
        this.balanceAmount=this.balanceAmount
      }else{
        this.balanceAmount="0.0"
      }
    })
  }


  exportPDF() {
    this.showSpinner=true
    //  TableUtil.exportTableToExcel("downloadInvoice","Appointments");
     let DATA: any = document.getElementById('downloadInvoice');
     html2canvas(DATA).then((canvas) => {
       let fileWidth = 210;
       let fileHeight = (canvas.height * fileWidth) / canvas.width;
       const FILEURI = canvas.toDataURL('image/png');
       let PDF = new jsPDF('p', 'mm', 'a4');
       let position = 0;
       PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
       PDF.save('Invoice.pdf');
       this.showSpinner=false

     });

    }
    print(){
      window.print()
    }

}
