
const StartGame = ({toggle}) => {
  return (
    <div className="font-display max-w-295 h-[screen] flex mx-auto my-0 items-center">
        <div>
            <img src="./images/dices.png" alt="dices" />
        </div>
        <div className="">
            <h1 className="text-7xl whitespace-nowrap">DICE GAME</h1>
            <button onClick={toggle} className="py-2.5 px-4.5 bg-black text-white rounded-md min-w-56 text-base border border-transparent hover:bg-white hover:border-black hover:text-black hover:transition duration-300 ease-in cursor-pointer">
                PLAY NOW</button>
        </div>
    </div>
  )
}

export default StartGame;