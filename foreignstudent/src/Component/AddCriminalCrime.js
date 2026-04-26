import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddCriminalCrime() {
    const [psid, setPSId] = useState("");
    const [crimeid, setCrimeId] = useState("");
    const [crimedetails, setCrimeDetails] = useState("");
    const [passportno, setPassportNo] = useState("");

    const [list, setList] = useState([])
    function GetCrime() {
        setPSId(sessionStorage.getItem("UserId"));
        axios
            .get("http://localhost:8080/GetCrime")
            .then((res) => {
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    useEffect(() => {
        GetCrime();
    },[])
    function ClearAll() {
        setCrimeId("");
        setPassportNo("");
        setCrimeDetails("");
    }
    function handleAddCriminal(e) {
        debugger;
        e.preventDefault();
        const obj = { crimedetails };
        if(crimeid=="")
        {
            toast.error("Select Crime")

        }
        else if(passportno=="")
        {
            toast.error("Enter Passport No")
        }
        else if(crimedetails=="")
        {
            toast.error("Enter Crime Description")
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddCriminalCrime/${passportno}/${crimeid}`, obj)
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
                        <h2 className='text-center text-muted'>Add Criminal Crime</h2>
                       
                        <div className='mb-3'>
                            <label>Select Crime</label>
                            <select className='form-select mb-3'
                                value={crimeid}
                                onChange={(e) =>setCrimeId(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {
                                    list.filter(c=>c.policestaff["psid"]==psid).map(
                                        c=>(
                                            <option key={c.crimeid} value={c.crimeid}>
                                            {c.crimename}
                                            </option>   
                                        )
                                    )
                                }
                               
                            </select>
                        </div>
                        <div className='mb-3'>
                            <label>Enter Passport No</label>
                            <input type='text'
                                className='form-control'
                                value={passportno}
                                onChange={(e) => setPassportNo(e.target.value)} />
                        </div>
                        <div className='mb-3'>
                            <label>Enter Crime Details</label>
                            <input type='text'
                                className='form-control'
                                value={crimedetails}
                                onChange={(e) => setCrimeDetails(e.target.value)} />
                        </div>
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handleAddCriminal}>Add Criminal Crime</Link>
                        </div>
                    </div>

                </div>
                
            </div>
        </div>
  )
}
