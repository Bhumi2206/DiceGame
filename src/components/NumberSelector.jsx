import React, { useState } from 'react'

const NumberSelector = ({seterror,error ,selectedNumber, setSelectedNumber}) => {

    const arrNumber = [1, 2, 3, 4, 5, 6];

    const numberSelectorHandler = (value) => {
      setSelectedNumber(value);
      seterror("");
    }

  return (
    <div className="flex flex-col items-end">
       <p className="text-red-700 text-xl">{error}</p>
        <div className='flex gap-6'>
          {arrNumber.map((value, i) => (
               <div className={`box-border h-18 w-18 border border-black grid place-items-center text-2xl font-bold ${value == selectedNumber ? "bg-black text-white" : "bg-white text-black"}`}key={i} 
                onClick={() => numberSelectorHandler(value)}>
              {value}</div>
            ))}
          
        </div>

        <p className="text-2xl font-bold">Select Number</p>
    </div>
  )
}

export default NumberSelector