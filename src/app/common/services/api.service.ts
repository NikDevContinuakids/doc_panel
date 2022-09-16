import { HttpClient, HttpErrorResponse, HttpEvent, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Observable, observable, Subject, throwError } from "rxjs";
import { catchError, finalize } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})

export class ApiService {
  private options;
  static API_URL: any;
  static PopupTimeout: number;
  static broadcastSubject =  new Subject();

  constructor(
    private httpClient: HttpClient,
    // private dbService: NgxIndexedDBService,
    private router: Router,
  ){}

  public get(url: string): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient.get(ApiService.API_URL + url, this.options).pipe(catchError(this.handleError));
  }

  public post(url: string, request: any): any {
    this.options = { Headers: this.configHeaders() };
    return this.httpClient.post( ApiService.API_URL + url, request, this.options).pipe(catchError(this.handleError));
  }

  public postNonQuery(url: string): any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient.post( ApiService.API_URL + url, {}, this.options).pipe(catchError(this.handleError))
  }

  public put(url: string, request: any) : any {
    this.options = { headers: this.configHeaders() };
    return this.httpClient.put( ApiService.API_URL + url, request, this.options).pipe(catchError(this.handleError));
  }

  public putNonQuery(url: string): any {
    this.options = { headers: this.configHeaders() }
    return this.httpClient.put( ApiService.API_URL + url, {}, this.options).pipe(catchError(this.handleError))
  }

  public delete(url: string) : any {
    this.options = { headers: this.configHeaders() }
    return this.httpClient.delete(ApiService.API_URL + url, this.options).pipe(catchError(this.handleError));
  }

  private configHeaders(): HttpHeaders {
    const headers = new HttpHeaders({
      "Access-Control-Allow-Methods": "*, OPTIONS",
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json;text/plain",
      "Cache-Control": "no-cache, no-store, must-revalidate, post-check=0, pre-check=0",
      "Pragma": "no-cache",
      "Expires": "0"
    });
    return headers;
  }

  handleError(error: HttpErrorResponse){
    // return Observable.throw(error.message);
    return throwError(error);
  }
}
