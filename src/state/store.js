import { configureStore } from "@reduxjs/toolkit";
import dettesReducer from "./dettesSlice";

export const store = configureStore({
  reducer: {
    dettes: dettesReducer,
  },
});
