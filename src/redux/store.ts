import { configureStore } from "@reduxjs/toolkit"
import audioReducer from "./slices/audioSlice"
import inputReducer from './slices/inputSlice'

const store = configureStore({
    reducer: {
        audio: audioReducer,
        input: inputReducer,
    },
})

export default store;
