import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function PassportDashboard() {
  return (
    <>
    <div className='container'>
      <h2 className='text-center text-primary mt-2'>Passport Staff Dashboard Component</h2>
      <div className='text-center my-5'>
      <Link to="addforeignstudentpassport" className='btn btn-primary mx-3'>Add Foreign Student Passport</Link>
      <Link to="viewforeignpassportpps" className='btn btn-primary mx-3'>View Foreign Student Passport</Link>
      <Link to="viewpostmessage" className='btn btn-primary mx-3'>View Post Message</Link>
     
      <Link to="/" className='btn btn-primary  mx-3'>Logout</Link>
      </div>
      
    </div>
    <Outlet/>
    </>
  )
}
