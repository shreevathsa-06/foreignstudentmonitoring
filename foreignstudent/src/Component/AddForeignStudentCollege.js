import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

export default function AddForeignStudentCollege() {
    const [coursename, setCourseName] = useState("");
    const [passportno, setPassportNo] = useState("");
    function handleAddFSCourse(e) {
        debugger;
        e.preventDefault();
        const obj = { coursename };
        var cid=sessionStorage.getItem("UserId");
        if(passportno=="")
        {
            toast.error("Enter Passport No");
        }
        else if(coursename=="")
        {
            toast.error("Enter Course Name");
        }
        else
        {
        axios
            .post(`http://localhost:8080/AddForeignStudentCollege/${passportno}/${cid}`, obj)
            .then((res) => {
                toast.success(res.data);
                ClearAll();
                GetFSC();
            })
            .catch((error) => {
                console.log(error);
                alert("Failed");
            });
        }
    }
    useEffect(() => {
        GetFSC();
    })
    const [list, setList] = useState([])
    function GetFSC() {
        axios
            .get("http://localhost:8080/GetForeignStudentCollege")
            .then((res) => {
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }


    function ClearAll() {
        setCourseName("");
        setPassportNo("");
    }
  return (
    <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <div className='card p-5'>
                        <h2 className='text-center text-muted'>Add Foreign Student Course</h2>
                        <div className='mb-3'>
                            <label>Enter Passport No</label>
                            <input type='text'
                                className='form-control'
                                value={passportno}
                                onChange={(e) => setPassportNo(e.target.value)} />
                        </div>
                        <div className='mb-3'>
                            <label>Enter Course Name</label>
                            <input type='text'
                                className='form-control'
                                value={coursename}
                                onChange={(e) => setCourseName(e.target.value)} />
                        </div>
                        
                        
                        <div className='my-3 text-end'>
                            <Link className='btn btn-primary' onClick={handleAddFSCourse}>Add Foreign Student Course</Link>

                            

                        </div>
                    </div>

                </div>
                <div className='col-6'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>Passport No</th>
                                <th>Course Name</th>
                                <th>Reg Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.filter(lst=>lst.collegemaster["collegeid"]==sessionStorage.getItem("UserId")).map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.foreignpassport.passportno}</td>
                                        <td>{item.coursename}</td>
                                        <td>{item.reqdate}</td>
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
