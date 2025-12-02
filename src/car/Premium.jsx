const Premium = ({ isChecked, onIsChecked }) => {
  
  return (
    <div style={{
      display: 'flex',
      gap: 5
    }}>
      <input type="checkbox"
        checked={isChecked}
        onChange={(e) => onIsChecked(e.target.checked)}
      />
      <h5>Premiums Only</h5>
    </div>
  );
};
export default Premium;