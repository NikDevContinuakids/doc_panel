import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-promotion',
  templateUrl: './add-promotion.component.html',
  styleUrls: ['./add-promotion.component.scss']
})
export class AddPromotionComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  constructor(    private histservice: historyService
    ) { }

  ngOnInit(): void {
    this.submitButtonTitle = 'Save';

    this.getFormFields();

    
  
  }

  getFormFields() {
    this.histservice.AddPromotionsForms().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }

}
