import React, { useState } from 'react';
import axios from 'axios';

function Api() {
    const [data, setData] = useState([]);

    async function getData() {
        try {
            let response = await axios.get('https://dummyjson.com/posts');
            setData(response.data.posts); // Correct property
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    }

    function MovePage() {
        window.location.href = '/task2';
    }

    return (
        <div className='container'>
            <div className='row text-center mt-2'>
                <div className='col mt-5'>
                    <h1>API</h1>
                    <button className='btn btn-warning' onClick={getData}>Click here for Task1</button>
                    <button className='btn btn-danger ms-3' onClick={MovePage} >Click here for Task-2</button>
                </div>
            </div>
            <div className='row text-center mt-5'>
                
                    {data.map(users => (
                        <div className ='col-4 mb-3  '>
                           <div className ='card h-100 shadow p-5 text-center bg-warning'>
                            <h5 className="card-title">{users.title}</h5>
                            <p className="card-text"> {users.body}</p>
                           
                            <p className="card-text mt-3" >Tags : {users.tags.join( ', ')}</p>
</div>
                           </div>
                       
                    ))}
                
            </div>
        </div>
    );
}

export default Api;
