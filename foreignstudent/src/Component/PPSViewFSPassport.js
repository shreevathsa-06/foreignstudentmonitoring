import React, { useState } from 'react'
import axios from 'axios'
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';

export default function PPSViewFSPassport() {
    const [passportno, setPassportNo] = useState("");
    const [passportlist, setPassportList] = useState([]);
    const handleGetPassport = () =>{
        debugger;
        if(passportno=="")
        {
            toast.error("Enter Passport No");
        }
        else
        {
        axios
          .get(`http://localhost:8080/GetForeignPassport/${passportno}`)
          .then((res) => {
            debugger
            setPassportList(res.data);
             
          })
          .catch((error) => {
            console.log(error);
            alert("Failed");
          });
        }
      }
  return (
    <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <div className='card p-5'>
                        <h2 className='text-center text-muted'>View Foreign Student Passport</h2>
                        <div className='mb-3'>
                            <label className='mb-2'>Enter Passport No</label>
                            <input type='text'
                                className='form-control'
                                value={passportno}
                                onChange={(e) => setPassportNo(e.target.value)} />
                        </div>
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handleGetPassport}>Get Passport Data</Link>
                        </div>
                    </div>

                </div>
               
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
                 
            </div>
        </div>
  )
}
