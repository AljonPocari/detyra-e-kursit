import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import membersReducer from './membersSlice';
import classesReducer from './classesSlice';
import equipmentReducer from './equipmentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    members: membersReducer,
    classes: classesReducer,
    equipment: equipmentReducer,
  }
});
