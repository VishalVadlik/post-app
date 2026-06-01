import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import CreatePost from './pages/CreatePost';
import Feed from './pages/Feed';
import EditPost from './pages/EditPost';

const App = () => {
  return (
    <>
      <Router>

        <Routes>
          <Route path='/' element={<CreatePost />} />
          <Route path='/feed' element={<Feed />} />
          <Route path='/edit-post/:id' element={<EditPost/>}/>

        </Routes>
        
      </Router>




    </>
  )
}

export default App
