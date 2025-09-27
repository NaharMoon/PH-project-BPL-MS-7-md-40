import React, { useState } from 'react';

import userImg from '../../assets/user-1.png'
import flagImg from '../../assets/report-1.png'

const Player = ({ player, availBalance, setAvailaBlebalance,purchasedPlayers,setPurchasedPlayers }) => {
    const { image, name, country, role, rating, batting_hand, bowling_style, price } = player;
    const [isSelected, setIsSelected] = useState(false);
    const handleSelected = (player, availBalance, setAvailaBlebalance) => {
        if (availBalance >= player.price) {
            setIsSelected(true);
            setAvailaBlebalance(availBalance - player.price);
            setPurchasedPlayers([...purchasedPlayers,player]);
        }
        else{
            alert('Insufficient Coin!!');
        }
    }
    return (
        <div>
            <div className="card bg-base-100  shadow-sm border-2 border-gray-100">
                <figure className='p-6 '>
                    <img className='rounded-xl '
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="px-6">
                    <div className='flex flex-col gap-y-3'>
                        <div className='flex gap-4'>
                            <img className='w-[24px] h-[24px]'
                                src={userImg} alt="" />
                            <p className="text-[20px] font-semibold">{name}</p>
                        </div>
                        <div className='flex justify-between items-center text-sm'>
                            <div className='flex gap-3'>
                                <img className='w-[18px] h-[18px]' src={flagImg} alt="" />
                                <span className='text-gray'>{country}</span>
                            </div>
                            <button className='text-gray btn rounded-[8px] font-normal text-sm'>{role}</button>
                        </div>
                        <hr className='border-hr' />
                    </div>
                    <div className='py-5 flex flex-col gap-y-2'>
                        <div className='flex justify-between items-center'>
                            <span className='font-bold'>Rating</span>
                            <span className='text-gray'>{rating}</span>
                        </div>
                        <div className='flex justify-between items-center'>
                            <span className='font-semibold'>{batting_hand}</span>
                            <span className='text-gray'>{bowling_style}</span>
                        </div>
                        <div className='flex justify-between items-center'>
                            <span className='font-semibold'>Price: ${price}</span>
                            <button disabled={isSelected} onClick={() => handleSelected(player, availBalance, setAvailaBlebalance)}
                                className='text-gray btn rounded-[8px] font-normal text-sm'>
                                {isSelected === false ? 'Choose Player' : 'Selected'}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Player;