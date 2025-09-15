import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API_KEY = import.meta.env.VITE_API_KEY;


export const addUsersOrders = createAsyncThunk('allUsersOrders/addUsersOrders',
    async (UsersOrders, { rejectWithValue }) => {
        try {
            console.log(UsersOrders)
            const res = await axios.post(`${API_KEY}/orders`,{...UsersOrders})
            const orders = res.data;
            console.log(orders)
            return orders ;
        } catch (error) {
            console.log(error.message);
            return rejectWithValue(error.message);
        }
    }
)

export const getUsersOrders = createAsyncThunk('allUsersOrders/getUsersOrders',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(`${API_KEY}/orders`)
            const allUsersOrders = await res.data;
            const orders = await allUsersOrders.orders
            return orders;
        } catch (error) {
            console.log(error.message);
            rejectWithValue(error.message)
        }
    }
)

export const allUsersOrdersSlice = createSlice({
    name: 'allUsersOrders',
    initialState: {
        ordersDetails: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: builder =>
        builder
            .addCase(addUsersOrders.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addUsersOrders.fulfilled, (state, action) => {
                state.ordersDetails.push(action.payload);
                state.loading = false;
            })
            .addCase(addUsersOrders.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            })
            .addCase(getUsersOrders.pending, (state, action) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(getUsersOrders.fulfilled, (state, action) => {
                state.ordersDetails = action.payload;
                state.loading = false;
            })
            .addCase(getUsersOrders.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
                state.ordersDetails = [];
            })
})

export const { completeOrderSubmit } = allUsersOrdersSlice.actions;
export default allUsersOrdersSlice.reducer;