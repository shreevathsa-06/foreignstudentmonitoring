import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddPolice() {
    const [cityid, setCityId] = useState("");
    const [stateid, setStateId] = useState("");
    const [areaid, setAreaId] = useState("");
    const [statelist, setStateList] = useState([]);
    const [citylist, setCityList] = useState([]);
    const [arealist, setAreaList] = useState([]);

    const [psname, setPSName] = useState("");
    const [emailid, setEmailId] = useState("");
    const [address, setAddress] = useState("");
    const [mobileno, setMobileNo] = useState("");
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
        setPSName("");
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
        GetPoliceStation();
    },[])
    function handleAddPoliceStation(e) {
        debugger;
        e.preventDefault();
        const obj = { psname,mobileno,emailid,address };
        if(stateid=="")
        {
            toast.error("Select State");
        }
        else if(cityid=="")
        {
            toast.error("Select City");
        }
        else if(areaid=="")
        {
            toast.error("Select Area");

        }
        else if(psname=="")
        {
            toast.error("Enter Police Station Name");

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
            .post(`http://localhost:8080/AddPoliceStation/${areaid}`, obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
                GetPoliceStation();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }
    }
    const [list, setList] = useState([])
    function GetPoliceStation() {
        axios
            .get("http://localhost:8080/GetPoliceStation")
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
                <h2 className='text-center text-muted'>Add Police Station</h2>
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
                    <label>Enter Police Station Name</label>
                    <input type='text'
                        className='form-control'
                        value={psname}
                        onChange={(e) => setPSName(e.target.value)} />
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
                    <Link className='btn btn-primary' onClick={handleAddPoliceStation}>Add Police Station</Link>
                </div>

            </div>

        </div>
        <div className='col-6'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>Area Name</th>
                                <th>Police Station Name</th>
                                <th>Mobile No</th>
                                <th>Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.areamaster.areaname}</td>
                                        <td>{item.psname}</td>
                                        <td>{item.mobileno}</td>
                                        <td>{item.address}</td>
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
