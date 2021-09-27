import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { IFeed } from 'src/app/models/feed/feed.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FeedService {

  constructor(private http: HttpClient, private toastr: ToastrService) { }

  // Adding a new Rss Feed to db
  save(feed : IFeed) {
    return this.http.post(`${environment.apiUrl}/feed`, feed);
  }

  // Getting the list of feeds
  getFeeds() : Observable<IFeed[]>{
    return this.http.get<IFeed[]>(`${environment.apiUrl}/feeds`);
  }

   // Getting the list of feeds
   getFeedById(id : string) : Observable<IFeed>{
    return this.http.get<IFeed>(`${environment.apiUrl}/feed/${id}`);
  }

  // Deleting a feed by id
  delete(id : string) {
    return this.http.delete<IFeed>(`${environment.apiUrl}/feed/${id}`).subscribe({
      next: data => {
          this.toastr.success("Delete successful")
      },
      error: error => {
          this.toastr.error('There was an error!', error.message)
      }
  });
  }

    // Update feed
    update(id : string, feed : IFeed) {
      return this.http.put<IFeed>(`${environment.apiUrl}/feed/${id}`, feed);
    }

}
