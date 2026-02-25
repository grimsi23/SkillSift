import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    signupData: null,
    loading: false,
    token: localStorage.getItem("token") || null,
    user: null,
    isAuthenticated: !!localStorage.getItem("token"),
    isPremium: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setSignupData(state,action){
            state.signupData = action.payload;
        },
        setLoading(state,action){
            state.loading = action.payload;
        },
        setToken(state,action){
            state.token = action.payload;
            state.isAuthenticated = true;
        },
        setUser(state,action){
            state.user = action.payload;
        },
        logout(state){
            state.token = null;
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem("token");
        },
    },
});

export const {setSignupData, setLoading, setToken, setUser, logout} = authSlice.actions;
export default authSlice.reducer;