import { useContext } from 'react';
import UserContext from '../context/UserContext.jsx';
import ThemeContext from '../context/ThemeContext.jsx';

const ChildC = () => {
  const data = useContext(UserContext);
  const theme = useContext(ThemeContext);
  return (
    <div>
      My name is {data.name} & i live in {data.city}
      Theme is : {theme}
    </div>
  );
};
export default ChildC;