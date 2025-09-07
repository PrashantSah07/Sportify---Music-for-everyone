import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AudioState {
    data: Record<string, any>;
}

const initialState: AudioState = {
    data: {}
};

const counterSlice = createSlice({
    name: 'audio',
    initialState,
    reducers: {
        addAudio: (state, action: PayloadAction<Record<string, any>>) => {
            state.data = action.payload
        },
    }
})

export const { addAudio } = counterSlice.actions
export default counterSlice.reducer

