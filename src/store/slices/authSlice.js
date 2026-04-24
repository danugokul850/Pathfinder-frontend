import { createSlice } from '@reduxjs/toolkit';
import { getItem, setItem, removeItem } from '../../utils/localStorage';
import { TOKEN_KEY, USER_KEY } from '../../utils/constants';

const initialState = {
  user: getItem(USER_KEY),
  token: getItem(TOKEN_KEY),
  isAuthenticated: !!getItem(TOKEN_KEY),
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      setItem(TOKEN_KEY, action.payload.token);
      setItem(USER_KEY, action.payload.user);
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      removeItem(TOKEN_KEY);
      removeItem(USER_KEY);
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      setItem(USER_KEY, state.user);
    }
  }
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;