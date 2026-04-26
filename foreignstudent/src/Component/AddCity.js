import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddCity() {
    const [cityname, setCityName] = useState("");
    const [stateid, setStateId] = useState("");
    function handleAddCity(e) {
        debugger;
        e.preventDefault();
        const obj = { cityname };
        if(stateid=="")
        {
            toast.error("Select State");
        }
        else if(cityname=="")
        {
            toast.error("Enter cityname");
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddCity/${stateid}`, obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
                GetCity();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }
    }
    useEffect(() => {
        GetCity();
        GetState();
    },[])
    const [statelist, setStateList] = useState([])
    function GetState() {
        axios
            .get("http://localhost:8080/GetState")
            .then((res) => {
                setStateList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    const [list, setList] = useState([])
    function GetCity() {
        axios
            .get("http://localhost:8080/GetCity")
            .then((res) => {
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }


    function ClearAll() {
        setCityName("");
        setStateId("");
    }
  return (
    <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <div className='card p-5'>
                        <h2 className='text-center text-muted'>Add City</h2>
                        <div className='mb-3'>
                            <label>Select State</label>
                            <select className='form-select mb-3'
                                value={stateid}
                                onChange={(e) => setStateId(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {statelist.map((item, index) => {
                                    return (
                                        <option key={index} value={item.stateid}>{item.statename}</option>
                                    );
                                })}
                            </select>
                        </div>
                        
                        <div className='mb-3'>
                            <label>Enter City</label>
                            <input type='text'
                                className='form-control'
                                value={cityname}
                                onChange={(e) => setCityName(e.target.value)} />
                        </div>
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handleAddCity}>Add City</Link>
                        </div>
                    </div>

                </div>
                <div className='col-6'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>State Name</th>
                                <th>City Name</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.statemaster.statename}</td>
                                        <td>{item.cityname}</td>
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
