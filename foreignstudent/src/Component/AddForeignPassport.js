import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddForeignPassport() {
    const [passportno, setPassportNo] = useState("");
    const [name, setName] = useState("");
    const [gname, setGName] = useState("");
    const [gender, setGender] = useState("");
    const [dob, setDOB] = useState("");
    const [mobileno, setMobileNo] = useState("");
    const [gmobileno, setGMobileNo] = useState("");
    const [emailid, setEmailId] = useState("");
    const [caddress, setCAddress] = useState("");
    const [saddress, setSAddress] = useState("");
    const [visafromdate, setVisaFromDate] = useState("");
    const [visatodate, setVisaToDate] = useState("");
    const [filepath, setFilePath] = useState("");

    function ClearAll() {
        setName("");
        setEmailId("");
        setMobileNo("");
        setCAddress("");
        setSAddress("");
        setGName("");
        setGMobileNo("");
        setDOB("");
        setGender("");
        setVisaFromDate("");
        setVisaToDate("");
    }
    const Image = (e) => {
        let file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          setFilePath(reader.result);
        };
      };
      function handleAddForeignStudent(e) {
        debugger;
        e.preventDefault();
        const obj = {passportno,name,gname,gender,dob,emailid,mobileno,gmobileno,caddress,saddress,visafromdate,visatodate,filepath };
        if(passportno=="")
        {
            toast.error("Enter Passport Port No");
        }
        else if(name=="")
        {
            toast.error("Enter Foreign Student Name");
        }
        else if(gname=="")
        {
            toast.error("Enter Guardian Name");

        }
        else if(gender=="")
        {
            toast.error("Enter Gender");

        }
        else if(emailid=="")
        {
            toast.error("Enter Email Id");
        }
        else if(mobileno=="")
        {
            toast.error("Enter Mobile No");
        }
        else if(gmobileno=="")
        {
            toast.error("Enter Guardian Mobile No");
        }
        else if(caddress=="")
        {
            toast.error("Enter Original Address");
        }
        else if(saddress=="")
        {
            toast.error("Enter Stay Address");
        }
        else if(visafromdate=="")
        {
            toast.error("Enter Visa From Date");
        }
        else if(visatodate=="")
        {
            toast.error("Enter Visa To Date");
        }
        else if(filepath=="")
        {
            toast.error("Select Photo");
        }
        else
        {
        axios
            .post("http://localhost:8080/AddForeignPassport", obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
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
                <h2 className='text-center text-muted'>Add Foreign Student Passport</h2>
                <div className='mb-3'>
                    <label>Enter Foreign Student Passport No</label>
                    <input type='text'
                        className='form-control'
                        value={passportno}
                        onChange={(e) => setPassportNo(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Name</label>
                    <input type='text'
                        className='form-control'
                        value={name}
                        onChange={(e) => setName(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Guardian Name</label>
                    <input type='text'
                        className='form-control'
                        value={gname}
                        onChange={(e) => setGName(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Gender</label>
                    <input type='text'
                        className='form-control'
                        value={gender}
                        onChange={(e) => setGender(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student DOB</label>
                    <input type='text'
                        className='form-control'
                        value={dob}
                        onChange={(e) => setDOB(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Email Id</label>
                    <input type='text'
                        className='form-control'
                        value={emailid}
                        onChange={(e) => setEmailId(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Mobile No</label>
                    <input type='text'
                        className='form-control'
                        value={mobileno}
                        onChange={(e) => setMobileNo(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Guardian MobileNo</label>
                    <input type='text'
                        className='form-control'
                        value={gmobileno}
                        onChange={(e) => setGMobileNo(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Country Address</label>
                    <input type='text'
                        className='form-control'
                        value={caddress}
                        onChange={(e) => setCAddress(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Stay Address</label>
                    <input type='text'
                        className='form-control'
                        value={saddress}
                        onChange={(e) => setSAddress(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Visa From Date</label>
                    <input type='text'
                        className='form-control'
                        value={visafromdate}
                        onChange={(e) => setVisaFromDate(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Foreign Student Visa To Date</label>
                    <input type='text'
                        className='form-control'
                        value={visatodate}
                        onChange={(e) => setVisaToDate(e.target.value)} />
                </div>
                <div className="form-group py-2">
                  <label>Choose image</label>
                  <input
                    type="file"
                    className="form-control"
                    onChange={Image}
                  />
                </div>
                <div className='my-3 text-end'>
                    <Link className='btn btn-primary mx-3' onClick={handleAddForeignStudent}>Add Foreign Student</Link>
                    
                </div>

            </div>

        </div>
 </div>
</div>
  )
}
