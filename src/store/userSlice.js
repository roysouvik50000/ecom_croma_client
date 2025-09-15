import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API_KEY = import.meta.env.VITE_API_KEY;


export const signUpUser = createAsyncThunk('user/signUpUser',
    async ({ name, email, password }, { rejectWithValue }) => {
        try {
            const res = await axios.post(`${API_KEY}/auth/signUp`,{name, email, password});
            // const user = res.data;
            return null;
        } catch (error) {
            console.log(error.message);
            return rejectWithValue(error.message || 'Network error');

        }
    }
)

export const logInUser = createAsyncThunk('user/logInUser',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const res = await axios.post(`${API_KEY}/auth/login`,{email, password})
            const userDetails = res.data;
            console.log(userDetails);
            return userDetails;
        } catch (error) {
            console.log(error.message);
            return rejectWithValue(error.message);
        }
    }
)

export const logOutUser = createAsyncThunk('user/logOutUser',
    async (_, { rejectedWithValue }) => {
        try {
            return true;
        } catch (error) {
            return rejectedWithValue(error.message)
        }
    }
)

export const userSlice = createSlice(
    {
        name: 'user',
        initialState: {
            user: null,
            isAuthenticted: false,
            loading: true,
            error: null
        },
        reducers: {
            setUser: (state, action) => {
                state.user = action.payload;
                state.isAuthenticted = true;
                state.loading = false;
                state.error = null;
            },
            clearUser: (state) => {
                state.user = null;
                state.isAuthenticted = false;
                state.loading = false;
                state.error = null;
            },
        },
        extraReducers: builder =>
            builder.
                addCase(signUpUser.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(signUpUser.fulfilled, (state, action) => {
                    state.user = action.payload;
                    state.loading = false;
                    state.error = null;
                    state.isAuthenticted = true;
                })
                .addCase(signUpUser.rejected, (state, action) => {
                    state.error = action.payload;
                    state.loading = false;
                    state.isAuthenticted = false;
                    state.user = null;
                })
                .addCase(logInUser.pending, (state, action) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(logInUser.fulfilled, (state, action) => {
                    state.user = action.payload;
                    state.loading = false;
                    state.isAuthenticted = true;
                    localStorage.setItem('ecomUser',JSON.stringify(action.payload))
                })
                .addCase(logInUser.rejected, (state, action) => {
                    state.error = action.payload;
                    state.isAuthenticted = false;
                    state.user = null;
                })
                .addCase(logOutUser.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(logOutUser.fulfilled, (state) => {
                    state.user = null;
                    state.isAuthenticted = false;
                    state.loading = false;
                    state.error = null;
                    localStorage.removeItem('ecomUser')
                })
                .addCase(logOutUser.rejected, (state, action) => {
                    state.error = action.payload;
                    state.loading = false;
                })
    }
)

export const { setUser, clearUser } = userSlice.actions;

export default userSlice.reducer;
