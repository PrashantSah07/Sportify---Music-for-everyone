import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface InputSlice {
    value: string;
}

const initialState: InputSlice = {
    value: ''
};

const inputSlice = createSlice({
    name: 'audio',
    initialState,
    reducers: {
        addInputValue: (state, action: PayloadAction<string>) => {
            state.value = action.payload
        },
    }
})

export const { addInputValue } = inputSlice.actions
export default inputSlice.reducer

