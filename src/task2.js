import React from 'react'
import { useState } from 'react'
import axios from 'axios';

function Task2() {
    var [data, setData] = useState([]);
    async function getData() {
        let Response = await axios.get('https://dummyjson.com/comments');

        setData(Response.data.comments);

    }



    return (
        <div className="container">
            <div className="row justify-content-center mt-5">
                <div className="col text-center mt-5">
                    <h1 className='text-center text-success'>Task2</h1>
                    <button className='btn btn-success mt-2' onClick={getData}> Click here to fetch data</button>
                </div>
            </div>
            <div className="row justify-content-center mt-5">

                {



                    data.map((item) => (
                        <div className='col-6 '>
                            <div className="card mb-3" key={item.id}>
                                <div className="card-body">
                                    <h5 className="card-title">{item.body}</h5>
                                    <p className="card-text">{item.user.username}</p>
                                </div>
                            </div>
                        </div>
                    ))


                }
            </div>
        </div>
    )
}

export default Task2