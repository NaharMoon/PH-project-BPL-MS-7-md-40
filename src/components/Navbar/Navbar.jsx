import React from 'react';
import navImg from '../../assets/logo.png'
import dollarImg from '../../assets/dollar-1.png'

const Navbar = ({availBalance}) => {
    return (
        <div>
            <div className="navbar bg-base-100">
                <div className="flex-1">
                    <img src={navImg} alt="" />
                </div>
                <div className="flex gap-2.5 justify-between items-center font-semibold border-2 border-gray-100 rounded-xl px-5 py-4">
                    <span>{availBalance}</span>
                    <span> coin</span>
                    <img className='w-[20px] h-[20px]' src={dollarImg} alt="" />
                </div>
            </div>

        </div>
    );
};

export default Navbar;