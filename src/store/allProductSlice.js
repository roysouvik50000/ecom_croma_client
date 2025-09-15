import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API_KEY = import.meta.env.VITE_API_KEY;



export const addProductToStore = createAsyncThunk('allProduct/addProductToStore',
    async (product, { rejectWithValue }) => {
        try {
            const res = await axios.post(`${API_KEY}/products`,{...product})
            const allProduct = res.data;
            console.log(allProduct);
            return allProduct;
        } catch (error) {
            console.log('error', error.message)
            return rejectWithValue(error.message)
        }
    }
)

export const getAllProduct = createAsyncThunk('allProduct/getAllProduct',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(`${API_KEY}/products`)
            const allProduct =await res.data;
            return allProduct;
        } catch (error) {
            console.log(error.message)
            return rejectWithValue(error.message);
        }
    }
)

export const removeProductFromStore = createAsyncThunk('allProduct/removeProductFromStore',
    async (productId, { rejectWithValue }) => {
        try {
            const res = await axios.delete(`${API_KEY}/products/${productId}`)
            return productId ;
        } catch (error) {
            console.log(error.message);
            return rejectWithValue(error.message);
        }
    }
)

export const allProductSlice = createSlice({
    name: 'allProduct',
    initialState: {
        allProduct: [],
        isLoading: true,
        error: null
    },
    reducers: {},
    extraReducers: builder =>
        builder
            .addCase(addProductToStore.pending, (state, action) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addProductToStore.fulfilled, (state, action) => {
                state.allProduct.push(action.payload);
                state.isLoading = false;
            })
            .addCase(addProductToStore.rejected, (state, action) => {
                state.error = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllProduct.pending, (state, action) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllProduct.fulfilled, (state, action) => {
                state.allProduct = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllProduct.rejected, (state, action) => {
                state.error = action.payload;
                state.isLoading = false;
            })
            .addCase(removeProductFromStore.fulfilled, (state, action) => {
                state.allProduct = state.allProduct.filter(product => product.id !== action.payload)
                state.error = null;
            })
            .addCase(removeProductFromStore.rejected, (state, action) => {
                state.error = action.payload;
            })

})

export default allProductSlice.reducer;