import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom";

export default function ViewPostMessage() {
    const [list, setList] = useState([])
    useEffect(() => {
        GetPostMessage();
    },[])
    function GetPostMessage() {
        axios
            .get("http://localhost:8080/GetPostMessage")
            .then((res) => {
                debugger
                setList(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }
  return (
    <div className='container'>
            <div className='row'>
            <h2 className='text-center text-muted'>View Post Message</h2>
                <div className='col-12 card p-5'>
                    <table className='table table-striped w-100 mx-auto'>
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>Passport No</th>
                                <th>Post Message</th>
                                <th>Post Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                list.filter(m=>m.ppsid==sessionStorage.getItem("UserId")).map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.foreignpassport_lst.passportno}</td>
                                        <td>{item.pmsg}</td>
                                        <td>{item.pdate}</td>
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
