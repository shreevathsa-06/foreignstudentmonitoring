import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function PoliceDashboard() {
  return (
    <>
    <div className='container'>
      <h2 className='text-center text-primary mt-2'>Police Staff Dashboard Component</h2>
      <div className='text-center my-5'>
      <Link to="addcrime" className='btn btn-primary mx-3'>Add Crime</Link>
      <Link to="policeviewfs" className='btn btn-primary mx-3'>View Foreign Student Passport</Link>
      <Link to="addcriminalcrime" className='btn btn-primary mx-3'>Add Criminal Crime</Link>
      <Link to="postmsg" className='btn btn-primary mx-3'>Post Message</Link>
      <Link to="/" className='btn btn-primary  mx-3'>Logout</Link>
      </div>
      
    </div>
    <Outlet/>
    </>
  )
}
