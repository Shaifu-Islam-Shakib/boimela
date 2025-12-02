import CarRow from './CarRow.jsx';

const CarList = ({ cars, searchTerm, isChecked }) => {
  let row = [];
  const cal = []
  console.log(row)
  cars.forEach((car) => {
    if (car.name.toLowerCase().indexOf(searchTerm.toLowerCase()) === -1) {
      return;
    }
    if (isChecked && car.premium === 'yes') {
      row.push(<CarRow car={car} />)
    }
    if (!isChecked) {
      row.push(<CarRow car={car} />)
    }
  });


  return (
    <div style={{

    }}>{ row}</div>

  );
};
export default CarList;