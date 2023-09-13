import {
  HttpClient,
  HttpErrorResponse,
  HttpEvent,
  HttpHeaders,
} from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  Observable,
  observable,
  Subject,
  Subscription,
  throwError,
} from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  invokeFirstComponentFunction = new EventEmitter();
  invokeFirstComponentFunctionn = new EventEmitter();

  subsVar: Subscription;
  subscription1: Subscription;
  subscription2: Subscription;
  subscription3: Subscription;
  subscription4: Subscription;
  subscription5: Subscription;
  subscription6: Subscription;
  viewParticularData;
  private options;
  static API_URL: any;
  static PopupTimeout: number;
  static broadcastSubject = new Subject();
  static promotionEdit = new BehaviorSubject('');
  static serviceEdit = new BehaviorSubject('');
  static packageEdit = new BehaviorSubject('');
  static categoryEdit = new BehaviorSubject('');
  static addQuantity = new BehaviorSubject('');
  static deductQuantity = new BehaviorSubject('');
  static productCategoryEdit = new BehaviorSubject('');
  static productAboutEdit = new BehaviorSubject('');
  static preTreatmentEdit = new BehaviorSubject('');
  static addStaffEdit = new BehaviorSubject('');
  static submitAllForm = new BehaviorSubject('');
  static historyCardData = new BehaviorSubject('');

  // button click
  static closeModal1 = new BehaviorSubject('');
  static closeModal2 = new BehaviorSubject('');
  static closeModal3 = new BehaviorSubject('');
  static closeModal4 = new BehaviorSubject('');
  static closeModal5 = new BehaviorSubject('');
  static closeModal6 = new BehaviorSubject('');
  static closeModal7 = new BehaviorSubject('');
  static closeModal11 = new BehaviorSubject('');
  static closeModal12 = new BehaviorSubject('');

  constructor(
    private httpClient: HttpClient,
    // private dbService: NgxIndexedDBService,
    private router: Router
  ) {}
  setVIiewParticularData(data){
    this.viewParticularData=data
  }
  getVIiewParticularData(){
    debugger;
    return this.viewParticularData
  }
  onFirstComponentButtonClick() {
    this.invokeFirstComponentFunction.emit();
  }

  onFirstComponentButtonClickk() {
    this.invokeFirstComponentFunctionn.emit();
  }

  public get(url: string): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient
      .get(ApiService.API_URL + url, this.options)
      .pipe(catchError(this.handleError));
  }

  public post(url: string, request: any): any {
    this.options = { Headers: this.configHeaders() };
    return this.httpClient
      .post(ApiService.API_URL + url, request, this.options)
      .pipe(catchError(this.handleError));
  }

  public postNonQuery(url: string): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient
      .post(ApiService.API_URL + url, {}, this.options)
      .pipe(catchError(this.handleError));
  }

  public put(url: string, request: any): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient
      .put(ApiService.API_URL + url, request, this.options)
      .pipe(catchError(this.handleError));
  }

  public putNonQuery(url: string): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient
      .put(ApiService.API_URL + url, {}, this.options)
      .pipe(catchError(this.handleError));
  }

  public delete(url: string): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient
      .delete(ApiService.API_URL + url, this.options)
      .pipe(catchError(this.handleError));
  }

  private configHeaders(): HttpHeaders {
    const headers = new HttpHeaders({
      'Access-Control-Allow-Methods': '*, OPTIONS',
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json;text/plain',
      'Cache-Control':
        'no-cache, no-store, must-revalidate, post-check=0, pre-check=0',
      Pragma: 'no-cache',
      Expires: '0',
    });
    return headers;
  }

  handleError(error: HttpErrorResponse) {
    // return Observable.throw(error.message);
    return throwError(error);
  }
}
