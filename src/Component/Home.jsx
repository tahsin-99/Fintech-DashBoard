import React from 'react';
import LeftSideBar from './LeftSideBar';
import RightSideBar from './RightSideBar';
import { Outlet } from 'react-router';

const Home = () => {
    return (
        <div className='flex justify-between '>
           
           <div   className=' w-[15%]'>
            <LeftSideBar></LeftSideBar>
           </div>
           <div className=' w-[85%]'>
             <nav className='border border-red-400 w-full h-20'></nav>
            <Outlet></Outlet>
           </div>
        </div>
    );
};

export default Home;