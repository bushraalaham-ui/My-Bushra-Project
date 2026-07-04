import { configureStore } from "@reduxjs/toolkit";
import centerSlice from './slices/centerSlice';

export const store = configureStore({
  reducer: {
 
center: centerSlice,
  
  },
});

export default store;