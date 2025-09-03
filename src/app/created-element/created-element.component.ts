import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, Renderer2, ViewChild } from '@angular/core';



@Component({
  selector: 'app-created-element',
  templateUrl: './created-element.component.html',
  styleUrl: './created-element.component.scss'
})


export class CreatedElementComponent implements AfterViewInit {
  @Input() tag: 'p' | 'div' | 'button' = 'p';
  @Input() text = '*Vacio*';
  @Input() parent?: HTMLElement | null;

  @Output() created = new EventEmitter<HTMLElement>();
  @Output() clicked = new EventEmitter<string>();

  @ViewChild('container', { static: true }) containerRef!: ElementRef;

  constructor(private renderer: Renderer2, private host: ElementRef){}

  ngAfterViewInit(){
    const el = this.renderer.createElement(this.tag);
    const el_text = this.renderer.createText(this.text);

    this.renderer.appendChild(el, el_text);
    this.renderer.listen(el, 'click', () => {
      this.clicked.emit(this.text);
    });

    if (this.parent) {
      this.renderer.appendChild(this.parent, el);
    } else {
      this.renderer.appendChild(this.host.nativeElement, el);
    }
    
    this.created.emit(el);
  }
}
