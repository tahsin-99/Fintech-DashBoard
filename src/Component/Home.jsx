import React from 'react';
import LeftSideBar from './LeftSideBar';
import RightSideBar from './RightSideBar';

const Home = () => {
    return (
        <div className='flex justify-between '>
           
           <div   className=' w-[15%]'>
            <LeftSideBar></LeftSideBar>
           </div>
           <div className=' w-[85%]'>
            <RightSideBar></RightSideBar>
           </div>
        </div>
    );
};

export default Home;