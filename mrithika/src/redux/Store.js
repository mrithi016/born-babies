import { configureStore } from "@reduxjs/toolkit";
import Slice from './Slice.js';

export const store=configureStore(
    {
        reducer:{
            cart:Slice,
        }
    }
)
export default store


