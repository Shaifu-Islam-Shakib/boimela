import { createStore, combineReducers, applyMiddleware } from 'redux';
import pkg from 'redux-logger';
const {createLogger} = pkg;
const InitialStateForPizza = {
  pizzaBase: 1000
};
const InitialStateForBurger = {
  burgerBuns: 1000
};
function orderPizza() {
  return {
    type: 'ORDER_PIZZA'
  };
}
function orderBurger() {
  return {
    type: 'ORDER_BURGER'
  };
}

function reducerPizza(state = InitialStateForPizza, action) {

  switch (action.type) {
    case 'ORDER_PIZZA':
      return {
        ...state,
        pizzaBase: state.pizzaBase - 1
      };
    default:
      return state;
  }
}
function reducerBurger(state = InitialStateForBurger, action) {

  switch (action.type) {
    case 'ORDER_BURGER':
      return {
        ...state,
        burgerBuns: state.burgerBuns - 1
      };
    default:
      return state;
  }
}
// for combining multiple reducers ,we have to use combineReducers() method
const rootReducer = combineReducers({
  pizza: reducerPizza,
  burger: reducerBurger
});
const logger = createLogger()
const store = createStore(rootReducer, applyMiddleware(logger));

store.subscribe(() => { });
store.dispatch(orderBurger());
store.dispatch(orderBurger());