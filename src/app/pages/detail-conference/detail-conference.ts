import { Component } from '@angular/core';

@Component({
  selector: 'app-detail-conference',
  standalone:true,
  imports: [],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference {
conference:conference;

  constructor (private confService:conferenceService, private curreentRoute:ActivedRoute){

  }
  ngOnInit():void{
    let list:conference[]=this.confService.list;
    let id:any=this.currentRoute.snapshot.params()
  }
}
