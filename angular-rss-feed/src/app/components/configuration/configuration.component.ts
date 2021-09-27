import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { first } from 'rxjs/operators';
import { FeedService } from 'src/app/services/feed/feed.service';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss']
})
export class ConfigurationComponent implements OnInit {

  form: FormGroup = new FormGroup({});
  loading = false;
  submitted = false;
  periodictyUnit : string[] = ["Minute", "Hour", "Day", "Week", "Month", "Year"];
  isEdit : boolean = false;
  id : string = '';

  constructor(private feesService : FeedService, private formBuilder: FormBuilder, private router : Router, private toastr: ToastrService, private activatedRoute : ActivatedRoute) {
   }

  ngOnInit(): void {
   
    this.form = this.formBuilder.group({
      feedName: ['', Validators.required],
      feedUrl: ['', [Validators.required]],
      feedPeriodicity : ['', [Validators.required, Validators.min(1), Validators.max(24)]],
      feedPeriodicityUnit : [null, [Validators.required]]
    });

    //  Check if URL got query parms
    this.activatedRoute.params.subscribe(params => {
      // If true change page to edit and fill the forms
      if(params && params.id){
        this.isEdit = true;
        this.id = params.id;
        this.feesService.getFeedById(params.id).pipe(first())
        .subscribe(data => this.form.patchValue(data));
      }
    })
  }

  //  convenience getter for easy access to form fields
  get f() { return this.form.controls; }

  onSubmit() {
    this.submitted = true;

    this.loading = true;
    if(!this.isEdit){
      this.addFeed();
    }else {
      this.editFeed();
    }
   
}

  addFeed() {
    this.feesService.save(this.form.value)
    .pipe(first())
    .subscribe(
        data => {
          this.toastr.success("New RSS feed has been successfully added!");
          this.router.navigate(['/list']);
        },
        error => {
            this.loading = false;
            this.toastr.error("There was a server error adding the data !",error)
        });
  }

  editFeed() {
    this.feesService.update(this.id, this.form.value)
    .pipe(first())
    .subscribe(
        data => {
          this.toastr.success("RSS feed has been successfully updated!")
          this.router.navigate(['/list']);
        },
        error => {
            this.loading = false;
            this.toastr.error("There was a server error adding the data !" , error)
        });
  }

}
