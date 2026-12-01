import React from 'react'

const Testing = ({value, changeState}) => {

    console.log(value)
    let finalValue = JSON.stringify(value)

    const handleClick = () => {
        changeState(!value)
    }

  return (
    <div>
        <h1 className='text-2xl'>
            State value is: {finalValue}
        </h1>
        <button onClick={handleClick} className='bg-red-600 text-white px-5 py-2 cursor-pointer'>Toggle Change</button>
    </div>
  )
}

export default Testing