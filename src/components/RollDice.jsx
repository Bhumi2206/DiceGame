import React, { useState } from 'react'

const RollDice = ({rollDice, currentDice}) => {

  

  // const generateRandomNo = (min, max) => {
  //   return Math.floor(Math.random() * (max - min) + min);
  // };


  // const rollDice  = () => {
  //   const randomNumber = generateRandomNo(1, 7);
  //   setCurrentDice((prev) => randomNumber);
  // }

  return (
    <div className='flex flex-col items-center mt-12'>
      <div className="cursor-pointer" onClick={rollDice}>
        <img src={`./images/dice_${currentDice}.png`} alt="dice1" />
        
      </div>
      <p className="text-2xl">Click on Dice to roll</p>
    </div>
  )
}

export default RollDice