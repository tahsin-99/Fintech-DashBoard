
import LeftSideBar from './LeftSideBar';
import RightSideBar from './RightSideBar';
import { Outlet } from 'react-router';
import RoleToggle from './RoleToggle';
import logo from "../../src/assets/logo.png";
import { useAuth } from '../Auth/AuthProvider';

const Home = () => {
      const {role,setRole}=useAuth()
    return (
        <div className='flex justify-between '>
           
           <div   className=' w-[15%]'>
            <LeftSideBar></LeftSideBar>
           </div>
           <div className=' w-[85%]'>
             <nav className='border border-red-400 w-full h-20'>
                <div className='flex justify-between px-5'>
                    <div>
                        <div className="flex items-center mt-">
                                <div>
                                  <img className="w-20  ml-2 " src={logo} alt="logo" />
                                </div>
                                <div>
                                  <span className="text-3xl font-bold text-blue-600">Paylix</span>
                                </div>
                              </div>
                    </div>
                    <div className='mt-5'>
                        <RoleToggle role={role} setRole={setRole}></RoleToggle>
                    </div>
                </div>
             </nav>
            <Outlet></Outlet>
           </div>
        </div>
    );
};

export default Home;