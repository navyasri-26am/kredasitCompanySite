import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';

export interface RawHeroImage {
  id?: string | number;
  base64?: string;       // optional
  data?: string;         // sometimes responses use 'data'
  mimeType?: string;     // optional, e.g. "image/png"
  // fallback when API returns plain string: the item itself is base64
}
@Injectable({
  providedIn: 'root'
})
export class Heroimageservice {
  success: any;
  loading: any;
  error: any;
  uploadHeroImage(file: File) {
    throw new Error('Method not implemented.');
  }
  private url = '';

  constructor(private http: HttpClient) {}

  getHeroImages(): Observable<(RawHeroImage | string)[]> {
    // We don't know exact API shape; expect an array. Adjust if API returns object.
    return this.http.get<any>(this.url).pipe(
      map(res => {
        
        // If response is an object with `images` property
        if (!res) return [];
        if (Array.isArray(res)) return res;
        // common wrappers
        if (res.images && Array.isArray(res.images)) return res.images;
        if (res.data && Array.isArray(res.data)) return res.data;
        // unknown: try to coerce to array
        return Array.isArray(res) ? res : [res];
      }),
      catchError(err => {
        return throwError(() => err);
      })
    );
  }
}
