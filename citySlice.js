import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cities: [],
    SelectedCity: 'Mumbai',
    values: '',
    user: null,
    isLoggedIn: true,
    loginUser: null,
    Username: '',
    emailData: '',
    userEventData: '',
    initials: '',
}

export const citySlice = createSlice({
    name: 'city',
    initialState,
    reducers: {
        setCities: (state, action) => {
            state.cities = action.payload;
        },
        SetSelectedCity: (state, action) => {
            state.SelectedCity = action.payload;
        },
        SetValues: (state, action) => {
            state.values = action.payload;
        },
        setUserEventData: (state, action) => {
            state.userEventData = action.payload;
          },
          setInitials: (state, action) => {
            // state.initials = action.payload; // Update initials in state
            // state.Username = action.payload;
            // state.emailData=action.payload;
            const { initials, Username, emailData } = action.payload;
            state.initials = initials || ''; // Update initials
            state.Username = Username || ''; // Update Username
            state.emailData = emailData || ''; // Update emailData
          },

    },
});

export const { SetSelectedCity, SetValues, setCities,setUserEventData,setInitials} = citySlice.actions;
export default citySlice.reducer;
