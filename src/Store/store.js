import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../app/Features/Counters/CounterSlice";
import postSlice from "../app/Features/posts/PostSlice";

const store=configureStore({
    reducer: {
        counters: counterSlice,
        posts: postSlice
    }
})

export default store;