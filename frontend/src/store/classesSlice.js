import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:5000/api';
const getAuthHeader = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });

export const fetchClasses = createAsyncThunk('classes/fetchAll', async (_, { rejectWithValue }) => {
  try { const res = await axios.get(`${API}/classes`, getAuthHeader()); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const addClass = createAsyncThunk('classes/add', async (data, { rejectWithValue }) => {
  try { const res = await axios.post(`${API}/classes`, data, getAuthHeader()); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const editClass = createAsyncThunk('classes/edit', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await axios.put(`${API}/classes/${id}`, data, getAuthHeader()); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const removeClass = createAsyncThunk('classes/remove', async (id, { rejectWithValue }) => {
  try { await axios.delete(`${API}/classes/${id}`, getAuthHeader()); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const classesSlice = createSlice({
  name: 'classes',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClasses.pending, (s) => { s.loading = true; })
      .addCase(fetchClasses.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchClasses.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(addClass.fulfilled, (s, a) => { s.list.unshift(a.payload); })
      .addCase(editClass.fulfilled, (s, a) => { const i = s.list.findIndex(c => c._id === a.payload._id); if (i !== -1) s.list[i] = a.payload; })
      .addCase(removeClass.fulfilled, (s, a) => { s.list = s.list.filter(c => c._id !== a.payload); });
  }
});

export default classesSlice.reducer;
