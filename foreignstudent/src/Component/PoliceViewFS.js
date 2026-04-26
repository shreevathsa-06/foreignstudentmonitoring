import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";

export default function PoliceViewFS() {
    const [collegeid, setCollegeId] = useState("");
    const [passportlist, setPassportList] = useState([]);
    const [collegelist, setCollegeList] = useState([])
    const [studentlist, setStudentList] = useState([])
    const[ppcourse,setPPCourse]=useState(false);
    const[ppdata,setPPData]=useState(false);
    useEffect(() => {
        GetCollege();
    },[])
    function GetCollege() {
        var psid=sessionStorage.getItem("UserId");
        axios
            .get(`http://localhost:8080/GetCollegePS/${psid}`)
            .then((res) => {
                setCollegeList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
   
    const handleGetFSData=(cid)=>{
        debugger
        setCollegeId(cid);
        setPPCourse(false);
        setPPData(false);
        axios
            .get("http://localhost:8080/GetForeignStudentCollege")
            .then((res) => {
                debugger
                setStudentList(res.data);
                if(res.data.length>0)
                {
                    setPPCourse(true);
                }
            })
            .catch((error) => {
                console.log(error);
            });
    }
    const handlePassport = (passport) =>{
        debugger;
        axios
          .get(`http://localhost:8080/GetForeignPassport/${passport}`)
          .then((res) => {
            debugger
            setPassportList(res.data);
             if(res.data.length>0)
             {
                setPPData(true);
             }
          })
          .catch((error) => {
            console.log(error);
            alert("Failed");
          });
      }
  return (
    <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <div className='card p-5'>
                        <h2 className='text-center text-muted'>View Foreign Student Passport</h2>
                        <div className='mb-3'>
                            <label className='mb-2'>Select College</label>
                            <select className='form-select mb-3'
                                value={collegeid}
                                onChange={(e) => handleGetFSData(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {collegelist.map((college, index) => {
                                    return (
                                        <option key={index} value={college.collegeid}>{college.collegename}-{college.collegeid}</option>
                                    );
                                })}
                            </select>
                        </div>
                    </div>

                </div>
                { ppcourse?(
                    <div className='col-12'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>Passport No</th>
                                <th>Course Name</th>
                                <th>Reg Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                studentlist.filter(p => p.collegemaster["collegeid"] == collegeid).map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.foreignpassport.passportno}</td>
                                        <td>{item.coursename}</td>
                                        <td>{item.reqdate}</td>
                                        <td>
                                        <Link className="btn btn-primary me-3" onClick={() => handlePassport(item.foreignpassport.passportno)}>View Passport No</Link>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>

                </div>
                ):(
                    <p></p>
                )}
                {ppdata?(
                    <div className='col-12'>
                    <div className="list-group">
                        {passportlist.map((item, index) => {
                            return (
                                <div className="list-group-item py-3">
                                    <h5 className="mb-1">
                                        Foreign Student Name: {item.name}
                                    </h5>
                                    <div className='row'>
                                        <div className='col-3'>
                                            <p className="mb-1">Guardian Name:{item.gname}</p>
                                        </div>
                                        <div className='col-3'>
                                            <p className="mb-1">Gender:{item.gender}</p>
                                        </div>
                                        <div className='col-6'>
                                            <img src={item.filepath} width="100" height="100" />
                                        </div>
                                    </div>
                                    
                                    
                                    <div className='row mt-1'>
                                        <div className='col-3'>
                                            <p>DOB:{item.dob}</p>
                                        </div>

                                        <div className='col-3'>
                                            <p>Email Id:{item.emailid}</p>
                                        </div>
                                        <div className='col-3'>
                                        <p>Mobile No:{item.mobileno}</p>

                                        </div>
                                        <div className='col-3'>
                                        <p>Guardian Mobile No:{item.gmobileno}</p>
                                        </div>
                                    </div>
                                    <div className='row mt-1'>
                                        <div className='col-6'>
                                            <p>Country Address:{item.caddress}</p>
                                        </div>

                                        <div className='col-6'>
                                            <p>Stay Address:{item.saddress}</p>
                                        </div>
                                       
                                    </div>
                                    <div className='row mt-1'>
                                        <div className='col-6'>
                                            <p className='fw-bold text-danger'>Visa From Date:{item.visafromdate}</p>
                                        </div>

                                        <div className='col-6'>
                                            <p className='fw-bold text-danger'>Visa To Date:{item.visatodate}</p>
                                        </div>
                                       
                                    </div>
                                </div>
                            );
                        })}


                    </div>


                </div>  
                ):(
                    <p></p>
                )}     
            </div>
        </div>
  )
}
