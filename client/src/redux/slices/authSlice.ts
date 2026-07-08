import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import api from '@/lib/axios';

const extractError = (err: any) =>
  err.response?.data?.error?.message ||
  err.response?.data?.message ||
  err.message ||
  'An error occurred';

const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: any, thunkAPI) => {
    try {
      const response = await api.post('/auth/login', credentials);
      toast.success('Logged in successfully');

      return { token: response.data.data.token, user: response.data.data.user };
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const registerUser = createAsyncThunk(
  'auth/register',
  async (userData: any, thunkAPI) => {
    try {
      const response = await api.post('/auth/register', userData);
      toast.success('Registration successful. Please log in.');
      return response.data.data;
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/auth/me');
      // Adjust this return path if your backend nests the user object differently
      return response.data.data.user; 
    } catch (error: any) {
      const message = extractError(error);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

interface IAuthState {
  user: any | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

const initialState: IAuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      toast.info('Logged out successfully');
    },
  },
  extraReducers: (builder) => {
    // register
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(registerUser.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(registerUser.rejected, (state) => {
      state.loading = false;
    });

    // login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
    });
    builder.addCase(loginUser.rejected, (state) => {
      state.loading = false;
    });

    
    builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    });
    builder.addCase(fetchCurrentUser.rejected, (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    });
  },
});

const { logout } = authSlice.actions;

export { loginUser, registerUser, logout, fetchCurrentUser };
export default authSlice.reducer;
