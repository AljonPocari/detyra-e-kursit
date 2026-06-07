import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:5000/api';
const getAuthHeader = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });

export const fetchEquipment = createAsyncThunk('equipment/fetchAll', async (_, { rejectWithValue }) => {
  try { const res = await axios.get(`${API}/equipment`, getAuthHeader()); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const addEquipment = createAsyncThunk('equipment/add', async (data, { rejectWithValue }) => {
  try { const res = await axios.post(`${API}/equipment`, data, getAuthHeader()); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const editEquipment = createAsyncThunk('equipment/edit', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await axios.put(`${API}/equipment/${id}`, data, getAuthHeader()); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const removeEquipment = createAsyncThunk('equipment/remove', async (id, { rejectWithValue }) => {
  try { await axios.delete(`${API}/equipment/${id}`, getAuthHeader()); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const equipmentSlice = createSlice({
  name: 'equipment',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEquipment.pending, (s) => { s.loading = true; })
      .addCase(fetchEquipment.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchEquipment.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(addEquipment.fulfilled, (s, a) => { s.list.unshift(a.payload); })
      .addCase(editEquipment.fulfilled, (s, a) => { const i = s.list.findIndex(e => e._id === a.payload._id); if (i !== -1) s.list[i] = a.payload; })
      .addCase(removeEquipment.fulfilled, (s, a) => { s.list = s.list.filter(e => e._id !== a.payload); });
  }
});

export default equipmentSlice.reducer;
