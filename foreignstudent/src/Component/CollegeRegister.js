import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function CollegeRegister() {
    const [cityid, setCityId] = useState("");
    const [stateid, setStateId] = useState("");
    const [areaid, setAreaId] = useState("");
    const [statelist, setStateList] = useState([]);
    const [citylist, setCityList] = useState([]);
    const [arealist, setAreaList] = useState([]);

    const [collegename, setCollegeName] = useState("");
    const [emailid, setEmailId] = useState("");
    const [address, setAddress] = useState("");
    const [mobileno, setMobileNo] = useState("");
    const [status, setStatus] = useState("Pending");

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
    function GetCity() {
        axios
            .get("http://localhost:8080/GetCity")
            .then((res) => {
                setCityList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    function GetArea() {
        axios
            .get("http://localhost:8080/GetArea")
            .then((res) => {
                setAreaList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    function ClearAll() {
        setCollegeName("");
        setEmailId("");
        setMobileNo("");
        setAddress("");
        setCityId("");
        setStateId("");
        setAreaId("");
    }
    useEffect(() => {
        GetState();
        GetCity();
        GetArea();
       
    },[])
    function handleAddCollege(e) {
        debugger;
        e.preventDefault();
        const obj = { collegename,mobileno,emailid,address,status };
        if(stateid=="")
        {
            toast.error("Enter State");
        }
        else if(cityid=="")
        {
            toast.error("Enter City");
        }
        else if(areaid=="")
        {
            toast.error("Select Area");

        }
        else if(collegename=="")
        {
            toast.error("Enter College Name");

        }
        else if(emailid=="")
        {
            toast.error("Enter Email Id");
        }
        else if(mobileno=="")
        {
            toast.error("Enter Mobile No");
        }
        else if(address=="")
        {
            toast.error("Enter Address");
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddCollege/${areaid}`, obj)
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
                <h2 className='text-center text-muted'>College Register</h2>
                <div className='mb-3'>
                    <label>Select State</label>
                    <select className='form-select mb-3'
                        value={stateid}
                        onChange={(e) =>setStateId(e.target.value)} required>
                        <option value={0}>--Select--</option>
                        {statelist.map((item) => (
                            <option key={item.stateid} value={item.stateid}>
                                {item.statename}
                            </option>
                        ))}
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
                    <label>Select Area</label>
                    <select className='form-select mb-3'
                        value={areaid}
                        onChange={(e) =>setAreaId(e.target.value)} required>
                        <option value={0}>--Select--</option>
                        {
                            arealist.filter(area=>area.citymasterlst["cityid"]==cityid).map(
                                area=>(
                                    <option key={area.areaid} value={area.areaid}>
                                    {area.areaname}
                                    </option>   
                                )
                            )
                        }
                       
                    </select>
                </div>
                <div className='mb-3'>
                    <label>Enter College Name</label>
                    <input type='text'
                        className='form-control'
                        value={collegename}
                        onChange={(e) => setCollegeName(e.target.value)} />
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
                    <label>Enter Address</label>
                    <input type='text'
                        className='form-control'
                        value={address}
                        onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div className='my-3 text-end'>
                    <Link className='btn btn-primary mx-3' onClick={handleAddCollege}>Register</Link>
                    <Link className='btn btn-primary' to="/">Home</Link>
                </div>

            </div>

        </div>
 </div>
</div>
  )
}
