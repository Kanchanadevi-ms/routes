import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Courses() {
  return (
    <div>
        <h2>You 're in the course page</h2>
    <div>
    <h2>Nested pages</h2>
    <Link style={{padding:'8px'}} to="/courses/search">search</Link>
    <Link style={{padding:'8px'}} to="/courses/list">List</Link>
    </div>
    <Outlet/>
    </div>
  )
}

export default Courses
