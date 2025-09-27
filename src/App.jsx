import { Suspense, useState } from 'react'
import './App.css'

import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import Navbar from './components/Navbar/Navbar'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'

const fetchPlayers = async () => {
  const res = await fetch('/playersData.json')
  return res.json()
}
const playersPromise = fetchPlayers();

function App() {

  const [toggle, setToggle] = useState(true);
  const [availBalance, setAvailaBlebalance] = useState(50000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const playerFilter = (unSelectPlayer) => {
    const newFilteredPlayers = purchasedPlayers.filter(purchasedPlayer => purchasedPlayer.id!==unSelectPlayer.id);
    setPurchasedPlayers(newFilteredPlayers);
    setAvailaBlebalance(availBalance + unSelectPlayer.price);
  }

  return (
    <>
      <div className='max-w-[1280px] mx-auto px-6'>
        <Navbar availBalance={availBalance}></Navbar>
        <div className='mt-7 flex flex-col gap-y-3 sm:flex-row justify-between items-center font-bold'>
          <div className='text-2xl'>{`${toggle === true ? `Available Players` : `Selected Players (${purchasedPlayers.length}/6)`}`}</div>
          <div className='flex'>
            <button onClick={() => setToggle(true)} className={`px-6 py-2.5 border-2 border-r-0 border-gray-200 rounded-l-xl ${toggle === true && 'bg-[#E7FE29]'}`}>Available</button>
            <button onClick={() => setToggle(false)}
              className={`px-6 py-2.5 border-2 border-l-0 border-gray-200 rounded-r-xl ${toggle === false && 'bg-[#E7FE29]'}`}>
              Selected <span>{`(${purchasedPlayers.length})`}</span>
            </button>
          </div>
        </div>
        {
          toggle === true ?
            <Suspense fallback={'Loading...'}>
              <AvailablePlayers
                playersPromise={playersPromise}
                availBalance={availBalance}
                setAvailaBlebalance={setAvailaBlebalance}
                purchasedPlayers={purchasedPlayers}
                setPurchasedPlayers={setPurchasedPlayers}
              >
              </AvailablePlayers>
            </Suspense>
            :
            <SelectedPlayers 
            purchasedPlayers={purchasedPlayers}
            playerFilter={playerFilter}
            >

            </SelectedPlayers>
        }

      </div>
    </>
  )
}

export default App
