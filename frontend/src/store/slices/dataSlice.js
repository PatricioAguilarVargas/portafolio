import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    projects: [],
    technologies: [],
    trajectory: [],
    settings: {},
    loading: false,
    error: null,
};

const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        setDataStart: (state) => {
            state.loading = true;
        },
        setProjects: (state, action) => {
            state.projects = action.payload;
            state.loading = false;
        },
        setTechnologies: (state, action) => {
            state.technologies = action.payload;
            state.loading = false;
        },
        setTrajectory: (state, action) => {
            state.trajectory = action.payload;
            state.loading = false;
        },
        setSettings: (state, action) => {
            state.settings = action.payload;
            state.loading = false;
        },
        setDataFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const {
    setDataStart,
    setProjects,
    setTechnologies,
    setTrajectory,
    setSettings,
    setDataFailure
} = dataSlice.actions;
export default dataSlice.reducer;
