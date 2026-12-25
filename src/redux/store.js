import { combineReducers, legacy_createStore as createStore } from 'redux';
import { BookingTicketReducer } from './reducers/BookingTicketReducer.js';

const rootReducer = combineReducers({ BookingTicketReducer });

export const store = createStore(rootReducer);
