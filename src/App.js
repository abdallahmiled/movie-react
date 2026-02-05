
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbarr from './components/Navbarr'
import Cards from './components/Cards';

import Card from './components/Card'
import AddCard from './components/Addcard';
import { useState } from 'react';
function App() {
 
  return (
    <div className="App">
      <Navbarr/>
      <Cards/>
      <Card setNewmovie={setNewmovie}/>
      <AddCard/>
    </div>
  );
}

export default App;
