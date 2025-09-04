import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Users from './components/Users';
import Posts from './components/Posts';

function App() {
return (
  <>
  <h2>Users List</h2>
  <Users></Users>
  <hr></hr>
  <h2>Post List</h2>
  <Posts></Posts>
  </>
)
}
    

export default App;
