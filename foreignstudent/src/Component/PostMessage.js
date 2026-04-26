import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function PostMessage() {
    const [ppsid, setPPSId] = useState("");
    const [psid, setPSId] = useState("");
    const [crimeid, setCrimeId] = useState("");
    const [pmsg, setPMsg] = useState("");
    const [passportno, setPassportNo] = useState("");

    const [cityid, setCityId] = useState("");
    const [stateid, setStateId] = useState("");
    const [statelist, setStateList] = useState([]);
    const [citylist, setCityList] = useState([]);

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
        setPPSId("");
        setCityId("");
        setStateId("");
        setCrimeId("");
        setPassportNo("");
        setPMsg("");
    }
    useEffect(() => {
        GetState();
        GetCity();
        GetPPS();
        GetCrime();
    }, [])
    const [list, setList] = useState([])
    function GetPPS() {
        axios
            .get("http://localhost:8080/GetPassportStaff")
            .then((res) => {
                debugger
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    const [crimelist, setCrimeList] = useState([])
    function GetCrime() {
        setPSId(sessionStorage.getItem("UserId"));
        axios
            .get("http://localhost:8080/GetCrime")
            .then((res) => {
                setCrimeList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    function handlePostMsg(e) {
        e.preventDefault();
        const obj = { ppsid,pmsg };
        if(stateid=="")
        {
            toast.error("Select State");
        }
        else if(cityid=="")
        {
            toast.error("Select City");
        }
        else if(ppsid=="")
        {
            toast.error("Select Passport Staff");
        }
        else if(crimeid=="")
        {
            toast.error("Select Crime");
        }
        else if(passportno=="")
        {
            toast.error("Enter Passport No");
        }
        else if(pmsg=="")
        {
            toast.error("Enter Message");
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddPostMessage/${passportno}/${crimeid}`, obj)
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
                        <h2 className='text-center text-muted'>Post Message</h2>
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
                                onChange={(e) => setCityId(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {
                                    citylist.filter(city => city.statemaster["stateid"] == stateid).map(
                                        city => (
                                            <option key={city.cityid} value={city.cityid}>
                                                {city.cityname}
                                            </option>
                                        )
                                    )
                                }

                            </select>
                        </div>
                        <div className='mb-3'>
                            <label>Select Passport Staff</label>
                            <select className='form-select mb-3'
                                value={ppsid}
                                onChange={(e) => setPPSId(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {list.filter(p => p.citymaster["cityid"] == cityid).map((item) => (
                            <option key={item.ppsid} value={item.ppsid}>
                                {item.ppstaffname}
                            </option>
                        ))}

                            </select>
                        </div>
                        <div className='mb-3'>
                            <label>Select Crime</label>
                            <select className='form-select mb-3'
                                value={crimeid}
                                onChange={(e) => setCrimeId(e.target.value)} required>
                                <option value={0}>--Select--</option>
                                {
                                    crimelist.filter(c => c.policestaff["psid"] == psid).map(
                                        c => (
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
                            <label>Enter Post Message</label>
                            <input type='text'
                                className='form-control'
                                value={pmsg}
                                onChange={(e) => setPMsg(e.target.value)} />
                        </div>
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handlePostMsg}>Post Message</Link>
                        </div>
                    </div>

                </div>
                
            </div>
        </div>
    )
}
