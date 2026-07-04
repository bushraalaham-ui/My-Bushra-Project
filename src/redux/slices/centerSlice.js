import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import superDoctorApi from '../../api/superDoctorApi';

export const fetchCenterInfo = createAsyncThunk('center/fetch', async () => {
    try {
        const response = await superDoctorApi.getCenterInfo();
        console.log("المصفوفة المستخرجة بنجاح:", response.data.data);
return response.data || [];        
    } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
        throw error;
    }
});

export const storeCenterInfo = createAsyncThunk('center/store', async (data) => {
    const response = await superDoctorApi.storeCenterInfo(data);
    console.log("البيانات القادمة من السيرفر:", response.data);
return response.data || [];});

export const updateCenterInfo = createAsyncThunk('center/update', async (data) => {
    const response = await superDoctorApi.updateCenterInfo(data);
return response.data || [];});

const centerSlice = createSlice({
    name: 'center',
    initialState: {
        branches: [],
        loading: false,
        error: null
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCenterInfo.pending, (state) => { state.loading = true; })
            // داخل extraReducers في centerSlice.js
.addCase(fetchCenterInfo.fulfilled, (state, action) => {
    state.loading = false;
    // نضع المصفوفة القادمة من action.payload (التي هي response.data.data)
    state.branches = action.payload || []; 
})
            .addCase(fetchCenterInfo.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default centerSlice.reducer;