import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private http: HttpClient){}

  getData()
  {
    // this.http.post('http://127.0.0.1:5000/insert', {}).subscribe(data => {
    this.http.get('http://127.0.0.1:5000/route').subscribe(data => {
    });
  }
}
