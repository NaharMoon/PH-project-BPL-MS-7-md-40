import React from 'react';
import SelectedPlayerCard from './SelectedPlayerCard/SelectedPlayerCard';

const SelectedPlayers = ({ purchasedPlayers, playerFilter }) => {
    
    return (
        <div className='py-8 space-y-5'>
            {
                purchasedPlayers.map(purchasedPlayer =>
                    <SelectedPlayerCard
                        playerFilter={playerFilter}
                        purchasedPlayer={purchasedPlayer}>
                    </SelectedPlayerCard>)
            }

        </div>
    );
};

export default SelectedPlayers;