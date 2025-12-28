import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ipeg',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ipeg.html',
  styleUrls: ['./ipeg.css'],
})
export class IpegComponent {
  person = [
    {
      name: 'Abhi',
      email: 'abhi245@gmail.com',
      image: 'https://i.pinimg.com/736x/23/c4/34/23c434e9f01dcefc51f01c9b4f381faf.jpg'
    },
    {
      name: 'Akhila',
      email: 'akhilava245@gmail.com',
      image: 'https://png.pngtree.com/thumb_back/fh260/background/20230830/pngtree-the-lotus-is-also-represented-image_13145607.jpg'
    }
  ];
}
