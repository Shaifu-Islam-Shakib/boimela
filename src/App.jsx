import { Provider } from 'react-redux';
import store from './components/redux/store.jsx';
import Movie from './movie/Movie.jsx';
import Bucket from './bucketList/Bucket.jsx';
import Car from './car/Car.jsx';
import Counter from './counter/Counter.jsx';
import Parent from './useContext/component/Parent.jsx';
import PizzaStore from './components/PizzaStore.jsx';
console.log(PizzaStore);
function App() {
  return (
    <div className="bg-blue-500 text-white p-4 rounded-lg">
    
     <Provider store={store}>
   <PizzaStore />
      </Provider> 
    </div >
  );
}

export default App;
