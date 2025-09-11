import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AudioState {
    data: Record<string, any>;
}

const getInitialData = () => {
    if (typeof window !== "undefined") {
        const saved = localStorage.getItem("data");
        return saved ? JSON.parse(saved) : {};
    }
    return {};
};

const initialState: AudioState = {
    data: getInitialData(),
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
export default counterSlice.reducer;

