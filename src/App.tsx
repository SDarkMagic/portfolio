import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import {NavBar, NavButton} from './components/navbar/nav-bar';
import { ModdingPage } from './pages/modding';
import { GameDevPage } from './pages/game-dev';
import logo from './logo.svg';
import './App.scss';
import "bootstrap/dist/css/bootstrap.min.css"


const pages: NavButton[] = [
  {
    label: "Home",
    path: "/",
    component: null
  },
  {
    label: "Modding",
    path: "/modding",
    component: <ModdingPage />
  },
  {
    label: "Game Dev",
    path: "/game-dev",
    component: <GameDevPage />
  }
]

function App() {
  return (
    <BrowserRouter>
    <NavBar navButtons={pages}></NavBar>
      <div className="App">
      </div>
    </BrowserRouter>
  );
}

export default App;
