import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize, share } from 'rxjs/operators';
@Injectable({
    providedIn: 'root'
})
export class ApiService {

    constructor(private http: HttpClient) { }

    baseUrl = 'http://localhost:3000/';

    private getCallInFlight = new Map<string, Observable<any>>();
    private postCallInFlight = new Map<string, Observable<any>>();
    private putCallInFlight = new Map<string, Observable<any>>();
    private deleteCallInFlight = new Map<string, Observable<any>>();

    private headers(): HttpHeaders {
        return new HttpHeaders({
            'Content-Type': 'application/json'
        });
    }

    getCall(url: string, params?: HttpParams): Observable<any> {
        const cacheKey = url + (params ? params.toString() : '');
        if (!this.getCallInFlight.has(cacheKey)) {

            const request = this.http.get(
                this.baseUrl + url,
                {
                    params,
                    headers: this.headers()
                }
            ).pipe(
                share(),
                finalize(() => this.getCallInFlight.delete(cacheKey))
            );
            this.getCallInFlight.set(cacheKey, request);
        }
        return this.getCallInFlight.get(cacheKey)!;
    }
    
    postCall(url: string, body: any, params?: HttpParams): Observable<any> {
        const cacheKey =
            url +
            (params ? params.toString() : '') +
            JSON.stringify(body);

        if (!this.postCallInFlight.has(cacheKey)) {
            const request = this.http.post(
                this.baseUrl + url,
                body,
                {
                    params,
                    headers: this.headers()
                }
            ).pipe(
                share(),
                finalize(() => this.postCallInFlight.delete(cacheKey))
            );
            this.postCallInFlight.set(cacheKey, request);
        }
        return this.postCallInFlight.get(cacheKey)!;
    }

    putCall(url: string, body: any): Observable<any> {

        const cacheKey =
            url +
            JSON.stringify(body);

        if (!this.putCallInFlight.has(cacheKey)) {

            const request = this.http.put(
                this.baseUrl + url,
                body,
                {
                    headers: this.headers()
                }
            ).pipe(
                share(),
                finalize(() => this.putCallInFlight.delete(cacheKey))
            );

            this.putCallInFlight.set(cacheKey, request);

        }

        return this.putCallInFlight.get(cacheKey)!;

    }

    deleteCall(url: string): Observable<any> {
        const cacheKey = url;
        if (!this.deleteCallInFlight.has(cacheKey)) {
            const request = this.http.delete(
                this.baseUrl + url,
                {
                    headers: this.headers()
                }
            ).pipe(
                share(),
                finalize(() => this.deleteCallInFlight.delete(cacheKey))
            );
            this.deleteCallInFlight.set(cacheKey, request);
        }
        return this.deleteCallInFlight.get(cacheKey)!;

    }


}