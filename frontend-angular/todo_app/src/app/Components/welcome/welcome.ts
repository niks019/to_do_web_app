import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome implements OnInit{
  name = '';
  constructor(private activatedRoute: ActivatedRoute){}

  ngOnInit(): void {
    this.name = this.activatedRoute.snapshot.params['name']
  }

}
