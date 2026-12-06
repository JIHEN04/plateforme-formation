import { Component, signal } from '@angular/core';
import { Header } from './shared/header/header';
import { Home } from './pages/home/home';
import { Footer } from './shared/footer/footer';
import { ListConference } from './pages/list-conference/list-conference';
import{RouterOutlet} from '@angular/router';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,Header, Home, Footer,ListConference],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mon-projet');
}
