import { createStore } from 'redux';

import pizzaReducer from './pizza/PizzaReducer.jsx';
const store = createStore(PizzaReducer);
export default store;