import { combineReducers } from 'redux';

import customerSlice from './slice/customer';
import customerFilterSlice from './slice/customerFilter';

export const rootReducer = {
  customer: customerSlice.reducer,
  customerFilter: customerFilterSlice.reducer
};
