import Header from './Header.jsx';
import SearchBar from './SearchBar.jsx';
import Premium from './Premium.jsx';
import CarList from './CarList.jsx';
import { useState } from 'react';
import CAR_DATA from './data.jsx';
const Car = () => {

  const [searchTerm, setSearchTerm] = useState('');
  const [isChecked, setIsCheked] = useState(false);
  
  return (
    <div style={{
      margin: 0,
      padding: 0,
    }}>
      <Header />
      <div style={{
        display: 'flex',
        gap: 18,
        alignItems: 'center',

      }}>
        <SearchBar searchTerm={searchTerm} onSearchTerm={setSearchTerm} />
        <Premium isChecked={isChecked} onIsChecked={setIsCheked} cars={CAR_DATA} />

      </div>
      <CarList cars={CAR_DATA} searchTerm={searchTerm} isChecked={isChecked} />
    </div>
  );
};
export default Car;