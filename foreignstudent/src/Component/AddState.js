import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddState() {
    const [statename, setStateName] = useState("");
    function handleAddState(e) {
        debugger;
        e.preventDefault();
        const obj = { statename };
        if(statename=="")
        {
            toast.error("Enter State Name");
        }
        else
        {
        axios
            .post("http://localhost:8080/AddState", obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
                GetState();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }
    }
    useEffect(() => {
        GetState();
    },[])
    const [list, setList] = useState([])
    function GetState() {
        axios
            .get("http://localhost:8080/GetState")
            .then((res) => {
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }


    function ClearAll() {
        setStateName("");
    }
  return (
    <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <div className='card p-5'>
                        <h2 className='text-center text-muted'>Add State</h2>
                        <div className='mb-3'>
                            <label>Enter State</label>
                            <input type='text'
                                className='form-control'
                                value={statename}
                                onChange={(e) => setStateName(e.target.value)} />
                        </div>
                        
                        
                        
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handleAddState}>Add State</Link>

                            

                        </div>
                    </div>

                </div>
                <div className='col-6'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>State Name</th>
                                
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.statename}</td>
                                       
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
