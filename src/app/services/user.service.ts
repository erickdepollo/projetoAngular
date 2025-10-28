import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap } from 'rxjs';
import { User } from '../models/user';
import { UserAuth } from '../models/userAuth';
import { UserReturn } from '../models/userReturn';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
}
@Injectable({
  providedIn: 'root'
})
export class UserService {
  BASE_URL: string = 'http://localhost:3000/';
  TOKEN_FIREBASE: string = 'AIzaSyDThl5AbjP3GU4XvtdpBn5ZvVUFVXMJMSA';
  FIREBASE_URL: string = 'https://identitytoolkit.googleapis.com/';

  constructor(private http:HttpClient) { }

  getUsers(): Observable<User[]>{
    return this.http.get<User[]>(this.BASE_URL + 'users', httpOptions);
  }

  login(data:any): Observable<UserAuth>{
    console.log(data)
    return this.http.post<UserAuth>(this.FIREBASE_URL + 'v1/accounts:signInWithPassword?key=' + this.TOKEN_FIREBASE, data, httpOptions);
  }

  addUser(user:any): Observable<User>{
    return this.http.post<User>(this.BASE_URL + 'users', user, httpOptions);
  }

  editUser(user:any): Observable<User>{
    let url:string = this.BASE_URL + 'users/' + user.id;
    return this.http.post<User>(url, user, httpOptions);
  }

  getUserById(id: string): Observable<UserReturn> {
    let data = {idToken: localStorage.getItem('token') || ''}
    var url: string = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyDThl5AbjP3GU4XvtdpBn5ZvVUFVXMJMSA';
    return this.http.post<UserReturn>(url, data, httpOptions).pipe(
      tap((retorno: UserReturn) => {
        console.log(retorno)
      }
      ),
      catchError(this.handleError<UserReturn>('erro ao listar eventos'))
    )
  }
  handleError<T>(arg0: string): (err: any, caught: Observable<UserReturn>) => import("rxjs").ObservableInput<any> {
    throw new Error('Method not implemented.');
  }

  deleteUser(user:any): Observable<User>{
    let url:string = this.BASE_URL + 'users/' + user.id;
    return this.http.post<User>(url, httpOptions);
  }

}
