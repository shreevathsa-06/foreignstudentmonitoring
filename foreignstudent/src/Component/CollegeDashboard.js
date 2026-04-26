import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function CollegeDashboard() {
  return (
    <>
    <div className='container'>
      <h2 className='text-center text-primary mt-2'>College Dashboard Component</h2>
      <div className='text-center my-5'>
      <Link to="viewforeignstudent" className='btn btn-primary mx-3'>View Foreign Student Passport</Link>
      <Link to="addfscourse" className='btn btn-primary mx-3'>Add Foreign Student Course</Link>
      <Link to="/" className='btn btn-primary  mx-3'>Logout</Link>
      </div>
      
    </div>
    <Outlet/>
    </>
  )
}
