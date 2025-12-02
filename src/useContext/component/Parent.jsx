
import UserContext from '../context/UserContext.jsx';
import ThemeContext from '../context/ThemeContext.jsx';
import ChildA from './ChildA.jsx';
const Parent = () => {
  const user = {
    name: 'Shakib',
    city: 'Ctg'
  };
  const theme = 'light'
  return (
    <div>
      <UserContext value={user} >
          <ThemeContext value={theme} >
          <ChildA />
        </ThemeContext>
      </UserContext>

    </div >
  );
};
export default Parent;