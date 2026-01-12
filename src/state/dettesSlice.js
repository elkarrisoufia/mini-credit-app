import { createSlice } from "@reduxjs/toolkit";
const savedDettes = JSON.parse(localStorage.getItem("dettes")) || [];

const initialState = {
  dettes: savedDettes,
};

const dettesSlice = createSlice({
  name: "dettes",
  initialState,
  reducers: {
    addDette: (state, action) => {
      state.dettes.push(action.payload);
      localStorage.setItem("dettes", JSON.stringify(state.dettes));
    },

    updateDette: (state, action) => {
      const index = state.dettes.findIndex(
        (d) => d.id === action.payload.id
      );
      if (index !== -1) state.dettes[index] = action.payload;
      localStorage.setItem("dettes", JSON.stringify(state.dettes));
    },

    deleteDette: (state, action) => {
      state.dettes = state.dettes.filter(
        (d) => d.id !== action.payload
      );
      localStorage.setItem("dettes", JSON.stringify(state.dettes));
    },
  },
});

export const { addDette, updateDette, deleteDette } = dettesSlice.actions;
export default dettesSlice.reducer;
