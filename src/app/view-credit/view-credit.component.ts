import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
@Component({
  selector: 'app-view-credit',
  templateUrl: './view-credit.component.html',
  styleUrls: ['./view-credit.component.scss']
})
export class ViewCreditComponent implements OnInit {
  creditId;
  showSpinner=false;
  receiptInfo:any[]=[]
  patientName;
  dob;
  patientId;
  ReceiptNo;
  ReceiptDate;
  Comments;
  totalPayable;
  PaymentMode;
  BankName;
  CardType;
  CardNumber;
  PID
  constructor(private doctorService:DoctorService,private route:ActivatedRoute) { }

  ngOnInit(): void {
    this.PID=localStorage.getItem('routingPID');

    this.route.queryParams.subscribe(params=>{
this.creditId=params['creditId']
    })
    this.creditReceipt()
  }
  creditReceipt(){
    
    let obj={}
    obj['creditId']=this.creditId
    this.doctorService.getDetailedCreditReceipt(obj).subscribe(response=>{
      this.receiptInfo=response['result']['0']
      this.patientName=this.receiptInfo['Name']
      this.dob=this.receiptInfo['DOB']
      this.patientId=this.receiptInfo['UHID']
      this.ReceiptNo=this.receiptInfo['ReceiptNo']
      this.Comments=this.receiptInfo['Comment']
      this.ReceiptDate=this.receiptInfo['Date']
      this.totalPayable=this.receiptInfo['Amount']
      this.PaymentMode=this.receiptInfo['PaymentMode']
      this.BankName=this.receiptInfo['BankName']
      this.CardType=this.receiptInfo['CardType']
      this.CardNumber=this.receiptInfo['CardNumber']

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
