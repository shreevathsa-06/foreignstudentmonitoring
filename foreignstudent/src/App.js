import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Login from './Component/Login'
import AdminDashboard from './Component/AdminDashboard'
import AddState from './Component/AddState'
import AddCity from './Component/AddCity'
import AddArea from './Component/AddArea'
import AddPolice from './Component/AddPolice'
import CollegeRegister from './Component/CollegeRegister'
import ApproveCollege from './Component/ApproveCollege'
import AddPassportStaff from './Component/AddPassportStaff'
import PassportDashboard from './Component/PassportDashboard'
import CollegeDashboard from './Component/CollegeDashboard'
import PoliceDashboard from './Component/PoliceDashboard'
import AddForeignPassport from './Component/AddForeignPassport'
import CollegeViewFSPP from './Component/CollegeViewFSPP'
import AddForeignStudentCollege from './Component/AddForeignStudentCollege'
import PoliceViewFS from './Component/PoliceViewFS'
import AddCrime from './Component/AddCrime'
import AddCriminalCrime from './Component/AddCriminalCrime'
import PostMessage from './Component/PostMessage'
import ViewPostMessage from './Component/ViewPostMessage'
import PPSViewFSPassport from './Component/PPSViewFSPassport'

export default function App() {
  return (
    <div>
      <BrowserRouter>
      <ToastContainer/>
    <Routes>
    <Route path="" element={<Login/>}/>
    <Route path="admindashboard" element={<AdminDashboard/>}>
    <Route path="addstate" element={<AddState/>}/>
    <Route path="addcity" element={<AddCity/>}/>
    <Route path="addarea" element={<AddArea/>}/>
    <Route path="addpolice" element={<AddPolice/>}/>
    <Route path="addpassportstaff" element={<AddPassportStaff/>}/>
    <Route path="approvecollege" element={<ApproveCollege/>}/>
    </Route>
    <Route path="collegeregister" element={<CollegeRegister/>}/>
    <Route path="passportstaffdashboard" element={<PassportDashboard/>}>
    <Route path="addforeignstudentpassport" element={<AddForeignPassport/>}/>
    <Route path="viewforeignpassportpps" element={<PPSViewFSPassport/>}/>
    <Route path="viewpostmessage" element={<ViewPostMessage/>}/>
    </Route>
    <Route path="collegedashboard" element={<CollegeDashboard/>}>
    <Route path="viewforeignstudent" element={<CollegeViewFSPP/>}/>
    <Route path="addfscourse" element={<AddForeignStudentCollege/>}/>
    </Route>
    <Route path="policedashboard" element={<PoliceDashboard/>}>
    <Route path="addcrime" element={<AddCrime/>}/>
    <Route path="policeviewfs" element={<PoliceViewFS/>}/>
    <Route path="addcriminalcrime" element={<AddCriminalCrime/>}/>
    <Route path="postmsg" element={<PostMessage/>}/>
    </Route>
    </Routes>
      </BrowserRouter>
    </div>
  )
}
