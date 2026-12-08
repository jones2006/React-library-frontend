import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",

  initialState: {
    userData: null,
    allUsers: [],
    allcomponents: [],
  },

  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },

    setAllUsers: (state, action) => {
      state.allUsers = action.payload;
    },

    setAllComponents: (state, action) => {
      state.allcomponents = action.payload;
    },
  },
});

export const { setUserData, setAllUsers, setAllComponents } = userSlice.actions;
export default userSlice.reducer;
