import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:5000/api';

const getAuthHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const fetchMembers = createAsyncThunk('members/fetchAll', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const res = await axios.get(`${API}/members?${query}`, getAuthHeader());
    return res.data;
  } catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const addMember = createAsyncThunk('members/add', async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${API}/members`, data, getAuthHeader());
    return res.data;
  } catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const editMember = createAsyncThunk('members/edit', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await axios.put(`${API}/members/${id}`, data, getAuthHeader());
    return res.data;
  } catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const removeMember = createAsyncThunk('members/remove', async (id, { rejectWithValue }) => {
  try {
    await axios.delete(`${API}/members/${id}`, getAuthHeader());
    return id;
  } catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const membersSlice = createSlice({
  name: 'members',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (s) => { s.loading = true; })
      .addCase(fetchMembers.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchMembers.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(addMember.fulfilled, (s, a) => { s.list.unshift(a.payload); })
      .addCase(editMember.fulfilled, (s, a) => { const i = s.list.findIndex(m => m._id === a.payload._id); if (i !== -1) s.list[i] = a.payload; })
      .addCase(removeMember.fulfilled, (s, a) => { s.list = s.list.filter(m => m._id !== a.payload); });
  }
});

export default membersSlice.reducer;
