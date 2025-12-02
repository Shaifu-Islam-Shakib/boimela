const CarDetails = ({ name, brand, year, price, premium }) => {
  return (
    <div style={{
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: 'gray',
      marginBottom: 10,
      backgroundColor: 'gray',
      borderRadius: 8,
      

    }}>
      <div style={{
        marginLeft: 10,

      }}>
        <p>Name: {name}</p>
        <p>Brand: {brand}</p>
        <p>Year: {year}</p>
        <p>Price: {price}</p>
        <p>Premium: {premium}</p>
      </div>
    </div>
  );
};
export default CarDetails;