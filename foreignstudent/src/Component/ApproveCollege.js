import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function ApproveCollege() {
    const [cityid, setCityId] = useState("");
    const [stateid, setStateId] = useState("");
    const [areaid, setAreaId] = useState("");
    const [statelist, setStateList] = useState([]);
    const [citylist, setCityList] = useState([]);
    const [arealist, setAreaList] = useState([]);
    const [collegelist, setCollegeList] = useState([]);
    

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
    function GetCollege() {
        axios
            .get("http://localhost:8080/GetCollege")
            .then((res) => {
                setCollegeList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
    function ClearAll() {
        setCityId("");
        setStateId("");
        setAreaId("");
    }
    useEffect(() => {
        GetState();
        GetCity();
        GetArea();
        GetCollege();
    }, [])

    const [collegeid, setCollegeId] = useState("");
    const [status, setStatus] = useState("");
    function assignData(college){
        debugger;
        setCollegeId(college.collegeid)
        setStatus("Approve");
        handleApproveCollege();
    
      }

      function handleApproveCollege(id){
        debugger
        //const obj = {collegeid,status}
        axios.put(`http://localhost:8080/UpdateCollege/${id}`)
        .then((res)=>{
            toast.success(res.data);
            ClearAll()
            GetCollege();
        })
        .catch((err)=>console.log(err))
      }
  return (
    <div className='container'>
    <div className='row'>
        <div className='col-12'>
            <div className='card p-5'>
                <h2 className='text-center text-muted'>Approve College</h2>
                <div className='mb-3'>
                    <label>Select State</label>
                    <select className='form-select mb-3'
                        value={stateid}
                        onChange={(e) => setStateId(e.target.value)} required>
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
                    <label>Select Area</label>
                    <select className='form-select mb-3'
                        value={areaid}
                        onChange={(e) => setAreaId(e.target.value)} required>
                        <option value={0}>--Select--</option>
                        {
                            arealist.filter(area => area.citymasterlst["cityid"] == cityid).map(
                                area => (
                                    <option key={area.areaid} value={area.areaid}>
                                        {area.areaname}
                                    </option>
                                )
                            )
                        }

                    </select>
                </div>
                <div>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>College Name</th>
                                <th>Mobile No</th>
                                <th>Address</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                collegelist.filter(college => college.areamasterlst["areaid"] == areaid && college.status == 'Pending').map(
                                    (college, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{college.collegename}</td>
                                            <td>{college.mobileno}</td>
                                            <td>{college.address}</td>
                                            <td>
                                                <Link className="btn btn-success" onClick={() => handleApproveCollege(college.collegeid)} >Approve</Link>

                                            </td>
                                        </tr>
                                    )
                                )
                            }
                        </tbody>
                    </table>
                </div>

            </div>

        </div>


    </div>
</div>
  )
}
