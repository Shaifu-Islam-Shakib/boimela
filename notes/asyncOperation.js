import { createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk'; import axios from 'axios';

const FETCH_REQUEST = 'FETCH_REQUEST';
const FETCH_SUCCESS = 'FETCH_SUCCESS';
const FETCH_ERROR = 'FETCH_ERROR';

//state
const InitialState = {
  loading: false,
  products: [],
  error: false
};

// actikn creator
function fetchRequest() {
  return {
    type: FETCH_REQUEST
  };
}
function fetchSuccess(product) {
  return {
    type: FETCH_SUCCESS,
    payload: product
  };
}
function fetchError() {
  return {
    type: FETCH_ERROR
  };
}
//reducer function 
function reducer(state = InitialState, action) {

  switch (action.type) {
    case FETCH_REQUEST:
      return {
        ...state, loading: true
      };
    case FETCH_SUCCESS:
      return {
        ...state, products: action.payload, loading: false
      };
    case FETCH_ERROR:
      return {
        ...state, error: true, loading: false
      };

    default:
      return state;
  }
}
//thunk action creato
const fetchData = () => {
  return (dispatch, getSate) => {
    dispatch(fetchRequest());
    axios.get('https://fakestoreapi.com/products').then(res => {

      const products = res.data.map((product) => {
        const data = {
          id: product.id, title: product.title,
          category: product.category
        };
        return data;
      });


      dispatch(fetchSuccess(products));
    }).catch(error => {
      console.log(error.message);
      dispatch(fetchError());
    });
  };
};
const store = createStore(reducer, applyMiddleware(thunk));
store.subscribe(() => console.log('Updated state: ', store.getState()));
store.dispatch(fetchData());