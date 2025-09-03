import { Component, Renderer2 } from '@angular/core';
import { CreatedElementComponent } from "./created-element/created-element.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CreatedElementComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'SideQuest-Botones_interactivos';
  insideOf = false;
  lastClicked = '';
  lastCreated : HTMLElement | null = null;
  elementList: {tag: 'p'| 'div' | 'button', text: string, parent?: HTMLElement | null}[] = [];
  constructor(private renderer: Renderer2){}

  addElement(tag: 'p'| 'div' | 'button'){
    const elm_text = prompt('Ingresar texto: ') || '*Vacio*';
    this.elementList.push({tag, text:elm_text, parent: this.insideOf ? this.lastCreated || undefined : undefined});
    this.insideOf = false;
  }

  setLastCreated(element: HTMLElement){
    this.lastCreated = element;
  }
  switchInside(){
    this.insideOf = !this.insideOf;
  }
  changeSize(){
    if(this.lastCreated){
      const randomSize = Math.floor(Math.random() * (40 - 10 + 1)) + 10;
      this.renderer.setStyle(this.lastCreated, 'font-size', `${randomSize}px`)
    }
  }
  handleClicked(text: string){
    this.lastClicked = text;
  }
}
