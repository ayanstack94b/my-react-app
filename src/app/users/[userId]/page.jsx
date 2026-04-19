import React from 'react';

const UsersDetailsPage = async({params}) => {
    const {userId} = await params
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    const user= await res.json() 
    console.log('users id is here:', user);
    return (
        <div className='border border-indigo-600 p-5 rounded w/8/12 mx-auto mt-20 bg-base-200'>
            <p className="">Name: {user.name}</p> <br />
            <p className="">Phone: {user.phone}</p> <br />
            <p className="">Email: {user.email}</p> <br />
            <p className="">Username: {user.username}</p> <br />
            <p className="">Website: {user.website}</p> <br />
        </div>
    );
};

export default UsersDetailsPage;