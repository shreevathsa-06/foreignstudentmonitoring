import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddArea() {
    const [cityid, setCityId] = useState("");
    const [stateid, setStateId] = useState("");
    const [statelist, setStateList] = useState([]);
    const [citylist, setCityList] = useState([]);

    const [areaname, setAreaName] = useState("");
    function GetState() {
        axios
            .get("http://localhost:8080/GetState")
            .then((res) => {
                setStateList(res.data);
                debugger
            })
            .catch((error) => {
                console.log(error);
            });
    }
    function GetCity() {
        axios
            .get("http://localhost:8080/GetCity")
            .then((res) => {
                setCityList(res.data);
                debugger
            })
            .catch((error) => {
                console.log(error);
            });
    }
    function ClearAll() {
        setAreaName("");
        setCityId("");
        setStateId("");
    }
    useEffect(() => {
        GetState();
        GetCity();
        GetArea();
    },[])

    function handleAddArea(e) {
        debugger;
        e.preventDefault();
        const obj = { areaname };
        if(stateid=="")
        {
            toast.error("Select State");
        }
        else if(cityid=="")
        {
            toast.error("Select City");
        }
        else if(areaname=="")
        {
            toast.error("Enter Area Name");
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddArea/${cityid}`, obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
                GetArea();
               
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }
    }
    const [list, setList] = useState([])
    function GetArea() {
        axios
            .get("http://localhost:8080/GetArea")
            .then((res) => {
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
  return (
    <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <div className='card p-5'>
                        <h2 className='text-center text-muted'>Add Area</h2>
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
                            <label>Select City</label>
                            <select className='form-select mb-3'
                                value={cityid}
                                onChange={(e) =>setCityId(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {
                                    citylist.filter(city=>city.statemaster["stateid"]==stateid).map(
                                        city=>(
                                            <option key={city.cityid} value={city.cityid}>
                                            {city.cityname}
                                            </option>   
                                        )
                                    )
                                }
                               
                            </select>
                        </div>
                        <div className='mb-3'>
                            <label>Enter Area Name</label>
                            <input type='text'
                                className='form-control'
                                value={areaname}
                                onChange={(e) => setAreaName(e.target.value)} />
                        </div>
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handleAddArea}>Add Area</Link>
                        </div>
                    </div>

                </div>
                <div className='col-6'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>City Name</th>
                                <th>Area Name</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.citymasterlst.cityname}</td>
                                        <td>{item.areaname}</td>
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
