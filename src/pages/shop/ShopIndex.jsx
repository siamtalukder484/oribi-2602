import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../../slices/counterSlice'

const ShopIndex = () => {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()

  const user = JSON.parse(localStorage.getItem("userData"))

  console.log(user)

  return (
    <div>
      <div>
          Name: {user.name}<br/>
          Class: {user.class}<br/>
          Address: {user.address}<br/>

        </div>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
              <h1 className='text-2xl text-red-500 py-10'>Count: {count}</h1>
              <button onClick={()=>dispatch(increment())}>increment</button>
    </div>
  )
}

export default ShopIndex