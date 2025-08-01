import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Home } from "./home/home";
import { About } from "./about/about";
import { Contact } from "./contact/contact";
import { Portfolio } from "./portfolio/portfolio";
import { Footer } from './footer/footer';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Home, About, Contact, Portfolio, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
