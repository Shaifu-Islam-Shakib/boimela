import { useReducer } from 'react';
const Counter = () => {
  const initialState = {
    count: 0
  };
  const reducerFun = (state, action) => {

    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 };
      case 'decrement':
        return { count: state.count - 1 };
      case 'reset':
        return { count: 0 };

      default:
        return state

    }
  };
  const [state, dispatch] = useReducer(reducerFun, initialState);

  return (
    <div>
      <button className='bg-amber-200' onClick={() => {
        return dispatch({ type: 'increment' })
      }}>Increment</button>
      <button className="bg-blue-500 text-white p-4 rounded-lg" onClick={() => dispatch({ type: 'decrement' })
      }>Decrement</button>
      <button onClick={() => dispatch({ type: 'reset' })
      }>Reset</button>
      <h3>{state.count}</h3>
    </div>
  )
};
export default Counter;