import React, { use } from 'react';
import Player from './Player';



const AvailablePlayers = ({ playersPromise,availBalance,setAvailaBlebalance,purchasedPlayers,setPurchasedPlayers}) => {

    const playersData = use(playersPromise);
    const players = playersData.players;
    
    return (
        <div className='my-8 mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
        {
            players.map(player => 
            <Player 
            player={player}
            availBalance={availBalance} 
            setAvailaBlebalance={setAvailaBlebalance} 
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers} 
            >
            </Player>)
        }

        </div>
    );
};

export default AvailablePlayers;