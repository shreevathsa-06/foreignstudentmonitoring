import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <>
    <div className='container'>
      <h2 className='text-center text-primary mt-2'>Admin Dashboard Component</h2>
      <div className='text-center my-5'>
      <Link to="addstate" className='btn btn-primary mx-3'>Add State</Link>
      <Link to="addcity" className='btn btn-primary  mx-3'>Add City</Link>
      <Link to="addarea" className='btn btn-primary  mx-3'>Add Area</Link>
      <Link to="addpassportstaff" className='btn btn-primary  mx-3'>Add Passport Staff</Link>
      <Link to="addpolice" className='btn btn-primary  mx-3'>Add Police Station</Link>
      <Link to="approvecollege" className='btn btn-primary  mx-3'>Approve College</Link>
      <Link to="/" className='btn btn-primary  mx-3'>Logout</Link>
      </div>
      
    </div>
    <Outlet/>
    </>
  )
}
