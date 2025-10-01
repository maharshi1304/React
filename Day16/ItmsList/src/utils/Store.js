import { configureStore } from "@reduxjs/toolkit";
import sliceDataReducer from './DataSlice'
 const Store = configureStore({
    reducer:{
       data: sliceDataReducer
    }
})

export default Store