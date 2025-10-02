import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  password = '';
  includeLetters = false;
  includeNumbers = false;
  includeSymbols = false;
  length = 0;

  onPasswordLength(value: string) {
    const parseValue = parseInt(value);
    if (!isNaN(parseValue)) {
      this.length = parseValue;
    }
  }

  onChangeUseLetter () {
    this.includeLetters = !this.includeLetters;
  }

  onChangeUseNumbers () {
    this.includeNumbers = !this.includeNumbers;
  }

  onChangeUseSymbols () {
    this.includeSymbols = !this.includeSymbols;
  }
  onButtonCLick(){
    let validChars = '';
    const numbers = '123456789';
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    const symbols = '!@()$%^*#&';

    if (this.includeLetters) {
      validChars += letters;
    }
    if (this.includeNumbers){
      validChars += numbers;
    }
    if (this.includeSymbols){
      validChars += symbols;
    }

    let generatePassword ='';
    
    for (let i=0; i < this.length; i++) {
        const index = Math.floor(Math.random() * validChars.length);
        generatePassword += validChars[index];
    }
    this.password = generatePassword;

  }

}
