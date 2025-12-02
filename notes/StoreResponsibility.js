import { createStore, applyMiddleware } from 'redux';


//Initial state 
const initialState = {
  pizzaBase: 100
};

//Action creater
function orderPizza() {
  return {
    type: 'ORDER_PIZZA',
    shopName: 'Pizza Store'
  };
}

// reducer 
function reducer(state = initialState, action) {
  switch (action.type) {
    case 'ORDER_PIZZA':


      return { ...state, pizzaBase: state.pizzaBase - 1 };
    default:
      return state;
  }
}


// 1  Store need to hold application state 
const store = createStore(reducer);

//2. It's expose a method called getState(): it has a method getState() which allows to access to the current state in the store.

//console.log('current state', store.getState());

// 3. Register listener via subscribe(listener):
const unsubscribe = store.subscribe(() => console.log('updated state: ', store.getState()));

// 4. It allows to update the state via dispatch(action)
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
unsubscribe()
store.dispatch(orderPizza());
store.dispatch(orderPizza());
console.log(store.getState());