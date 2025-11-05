import { Injectable, Signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';


export interface Post{
  id:number;
  title:string;
  body:string;
}

@Injectable({
  providedIn: 'root'
})
//Servicio conectarse a la API
export class PostsService {

  private baseUrl: string = "https://jsonplaceholder.typicode.com/posts";
  posts : Signal<Post[]>;

  constructor(private http: HttpClient){
    this.posts = toSignal(this.getPosts(), {initialValue: []});
  }
  
  getPosts(){
    //return this.http.get(this.baseUrl);
    return this.http.get<Post[]>(this.baseUrl).pipe(map(posts => posts.slice(0,10)));
  }
  
  
}//Cierra clase
