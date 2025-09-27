import React from 'react';
import delIcon from '../../../assets/Vector-del-icon.png'

const SelectedPlayerCard = ({ purchasedPlayer,playerFilter }) => {
    const handleUnSelect = (unSelectPlayer) => {
        playerFilter(unSelectPlayer);
    }

    const { image, name, role } =purchasedPlayer ;
    return (
        <div className='flex justify-between items-center p-5 border-2 border-gray-200 rounded-xl'>
            <div className='flex gap-x-6 items-center  '>
                <img className='w-[80px] rounded-xl' src={image} alt="" />
                <div className='gap-y-3'>
                    <p className='font-semibold text-xl'>{name}</p>
                    <p className='text-gray text-sm'>{role}</p>
                </div>
            </div>
            <div>
                <img onClick={() => { handleUnSelect(purchasedPlayer) }} src={delIcon} alt="" />
            </div>

        </div>
    );
};

export default SelectedPlayerCard;