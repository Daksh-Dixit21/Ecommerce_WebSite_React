import { configureStore, getDefaultMiddleware } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';
import authReducer from './AuthSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
        auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
    }),
});

export default store;