import React from 'react'
import './App.css';
import {Link,Route,Routes} from 'react-router-dom';
import Home from './pages/Courses';
import Courses from './pages/Courses';
import Search from './components/Search';
import List from './components/List';

function App() {
  return (
    <div className="App">
      <nav>
        <Link style={{padding:'8px'}} to ='/'>Home</Link>
         <Link style={{padding:'8px'}} to ='/courses'>Courses</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/courses' element={<Courses />}>
        <Route path='search' element={<Search />}/>
        <Route path='List' element={<List />}/>
        </Route>

       <Route path ='*' element={<div>No pages Found </div>} />
        </ Routes>
      
      </div>

  );
}

export default App;
