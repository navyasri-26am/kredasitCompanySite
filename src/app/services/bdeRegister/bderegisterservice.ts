import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class Bderegisterservice {
  
  private apiUrl='https://api.kredasit.com/api/Executive/register';

  http=inject(HttpClient);

  registerBde(data:any): Observable<any> {
    return this.http.post('https://api.kredasit.com/api/Executive/register',data);
  }


  getpin(data:any):Observable<any[]>{
    return this.http.get<any[]>(`https://api.postalpincode.in/pincode/${data}`)
  }


  getdist(data:any):Observable<any[]>{
    return this.http.get<any[]>(`https://api.kredasit.com/api/State/districtsByStateName/${data}`)
  }
}
