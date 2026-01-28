import React from 'react'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import RollDice from './RollDice'
import { useState } from 'react'
import Rules from './Rules'

const GamePlay = () => {

  const [score, setScore] = useState(0);

  const [selectedNumber , setSelectedNumber] = useState();
  const [currentDice , setCurrentDice] = useState(1);

  const[error, seterror] = useState("")

  const [showRules, setShowRules] = useState(false);


  const generateRandomNo = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };


  const rollDice  = () => {
    if(!selectedNumber)
    {
      seterror("YOU HAVE NOT SELECTED ANY NUMBER");
      return;
    }
    
    const randomNumber = generateRandomNo(1, 7);
    setCurrentDice((prev) => randomNumber);

    if(!selectedNumber) return ;

    if(selectedNumber == randomNumber)
    {
      setScore(prev => prev + randomNumber);
    }
    else{
      setScore(prev => prev - 2);
    }

    setSelectedNumber(undefined)
  }


  const resetScore = () =>{
    setScore(0);
  }

  return (
    <main className="pt-6">
      <div className="flex justify-around items-center">
        <TotalScore score = {score}/>
        <NumberSelector 

          error={error}
          seterror={seterror}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RollDice
        currentDice={currentDice} 
        rollDice={rollDice}
      />

      <div className="flex flex-col justify-center items-center gap-3 mt-10">
        <button 
          onClick={resetScore}  
          className="py-2.5 px-4.5 bg-white text-black rounded-md min-w-56 text-base border border-black hover:bg-black hover:border-white hover:text-white hover:transition duration-300 ease-in cursor-pointer">
        Reset Score</button>
        <button
          onClick={() => setShowRules(!showRules)}
          className="py-2.5 px-4.5 bg-black text-white rounded-md min-w-56 text-base border border-transparent hover:bg-white hover:border-black hover:text-black hover:transition duration-300 ease-in cursor-pointer">{showRules ? "Hide" : "Show"} Rules</button>
      </div>


      {showRules && <Rules/>}
       
    </main>
  )
}

export default GamePlay