import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import api from '@/lib/axios';

const extractError = (err: any) =>
  err.response?.data?.error?.message ||
  err.response?.data?.message ||
  err.message ||
  'An error occurred';

const getApplicationStats = createAsyncThunk(
  'applications/fetchStats',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/applications/stats');
      return response.data.data;
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const getApplications = createAsyncThunk(
  'applications/fetchAll',
  async (params: Record<string, string> | undefined, thunkAPI) => {
    try {
      const queryString = params
        ? `?${new URLSearchParams(params).toString()}`
        : '';
      const response = await api.get(`/applications${queryString}`);
      return response.data.data.applications;
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const updateApplicationStatus = createAsyncThunk(
  'applications/updateStatus',
  async ({ id, status }: { id: string; status: string }, thunkAPI) => {
    try {
      // Points to your PUT /api/applications/:id endpoint
      const response = await api.put(`/applications/${id}`, { status });
      toast.success(`Status moved to ${status}`);
      return response.data.data.application;
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const createApplication = createAsyncThunk(
  'applications/create',
  async (applicationData: any, thunkAPI) => {
    try {
      const response = await api.post('/applications', applicationData);
      toast.success('Application added successfully!');
      return response.data.data.application;
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const updateApplication = createAsyncThunk(
  'applications/updateDetails',
  async ({ id, data }: { id: string; data: any }, thunkAPI) => {
    try {
      const response = await api.put(`/applications/${id}`, data);
      toast.success('Application updated successfully!');
      return response.data.data.application;
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const deleteApplication = createAsyncThunk(
  'applications/delete',
  async (id: string, thunkAPI) => {
    try {
      await api.delete(`/applications/${id}`);
      toast.success('Application deleted successfully');
      return id; 
    } catch (error: any) {
      const message = extractError(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

interface IApplication {
  _id: string;
  company: string;
  role: string;
  location: 'remote' | 'onsite' | 'hybrid';
  status: 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Closed';
  appliedDate: string;
  nextFollowUpDate?: string;
}

interface IApplicationState {
  applications: IApplication[];
  stats: any | null;
  loading: boolean;
}

interface IApplicationState {
  applications: IApplication[];
  stats: any | null;
  loading: boolean;
}

const initialState: IApplicationState = {
  applications: [],
  stats: null,
  loading: false,
};

const applicationSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // getApplications
    builder.addCase(getApplications.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getApplications.fulfilled, (state, action) => {
      state.loading = false;
      state.applications = action.payload;
    });
    builder.addCase(getApplications.rejected, (state) => {
      state.loading = false;
    });

    // getApplicationStats
    builder.addCase(getApplicationStats.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getApplicationStats.fulfilled, (state, action) => {
      state.loading = false;
      state.stats = action.payload;
    });
    builder.addCase(getApplicationStats.rejected, (state) => {
      state.loading = false;
    });
  },
});
export type { IApplication };
export {
  getApplicationStats,
  updateApplicationStatus,
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};
export default applicationSlice.reducer;
