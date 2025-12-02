
import CarDetails from './CarDetails.jsx'
const CarRow = ({ car }) => {
  
  return (
    <>
      <CarDetails name={car.name} brand={car.brand} year={car.year} price={car.price} premium={car.premium} />

    </>
  );
};
export default CarRow;