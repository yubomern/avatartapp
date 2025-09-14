import { Component } from '@angular/core';

@Component({
  selector: 'app-appr',
  standalone: true,
  imports: [],
  templateUrl: './appr.component.html',
  styleUrl: './appr.component.scss'
})
export class ApprComponent {


     name  =  "ayoub smayen" ; 
     id  = 28 ;

     car  = {name : "LAMBORGINi" , power : 18855};

    updateName(x:Event){
      this.name  =   (x.target as HTMLInputElement).value;
      
    }

     reverseString (x : string) {

      console.log(x.split(" ").reverse().join(" "));
      return x.split(" ").reverse().join(" ");
     }


}
