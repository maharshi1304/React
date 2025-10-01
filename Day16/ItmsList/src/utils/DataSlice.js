import {createSlice} from '@reduxjs/toolkit'
const mySliceData = createSlice({
    name: "dataSlice",
    initialState: [],
    reducers:{
          addItems : (state, action)=>{
                  state.push(action.payload)
          },
          clearItems : (state,action)=>{
                const id = action.payload
             const filteredState  = state.filter((item)=>{
                     return item.id != id
                })
                 
                // console.log(filteredState)
                return filteredState
          }
    }
})
 
export default mySliceData.reducer
export const {addItems, clearItems} = mySliceData.actions
