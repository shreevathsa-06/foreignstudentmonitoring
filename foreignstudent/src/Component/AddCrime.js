import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddCrime() {
    const [psid, setPSId] = useState("");
    const [crimename, setCrimeName] = useState("");
    const [crimedescription, setCrimeDescription] = useState("");
    function handleAddCrime(e) {
        debugger;
        e.preventDefault();
        var psid=sessionStorage.getItem("UserId");
        const obj = { crimename,crimedescription };
        if(crimename=="")
        {
            toast.error("Enter Crime Name")

        }
        else if(crimedescription=="")
        {
            toast.error("Enter Crime Description")
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddCrime/${psid}`, obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
                GetCrime();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }
    }
    useEffect(() => {
        GetCrime();
        
    })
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
    function ClearAll() {
        setCrimeName("");
        setCrimeDescription("");
    }
  return (
    <div className='container'>
    <div className='row'>
        <div className='col-6'>
            <div className='card p-5'>
                <h2 className='text-center text-muted'>Add Crime</h2>
                <div className='mb-3'>
                    <label>Enter Crime</label>
                    <input type='text'
                        className='form-control'
                        value={crimename}
                        onChange={(e) => setCrimeName(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label>Enter Crime Description</label>
                    <input type='text'
                        className='form-control'
                        value={crimedescription}
                        onChange={(e) => setCrimeDescription(e.target.value)} />
                </div>
                
                
                <div className='my-3 text-end'>
                    <Link className='btn btn-primary' onClick={handleAddCrime}>Add Crime</Link>

                    

                </div>
            </div>

        </div>
        <div className='col-6'>
            <table className='table table-striped w-100 mx-auto'>
                <thead>
                    <tr>
                        <th>Sl No</th>
                        <th>Crime Name</th>
                        <th>Crime Date</th>
                        <th>Crime Description</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        list.filter(c=>c.policestaff["psid"]==psid).map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.crimename}</td>
                                <td>{item.crimedate}</td>
                                <td>{item.crimedescription}</td>
                               
                            </tr>
                        ))
                    }
                </tbody>
            </table>

        </div>
    </div>
</div>
  )
}
