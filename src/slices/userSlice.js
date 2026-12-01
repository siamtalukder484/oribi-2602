import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    id: "jkf45456ewre4w5r46",
    name: "tisha",
    class: "11",
    address: "uttara"
}

localStorage.setItem("userData", JSON.stringify(initialState))

export const userSlice = createSlice({
  name: 'userData',
  initialState,
  reducers: {
    userData: (state, action) => {
      state.value
    }
  }
})


export const { userData } = userSlice.actions


export default userSlice.reducer