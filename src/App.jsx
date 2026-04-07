import{ useEffect, useState } from 'react'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCoffee } from '@fortawesome/free-solid-svg-icons'
import axios from 'axios'

function App() {

  const [users, setUsers] = useState([]);
  const [countCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user1 , setUser1] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Error fetching data");
        setLoading(false);
      });

       axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUser1(res.data))
      .catch(err => console.log(err));
      

  }, [])

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }
  

  return (
    <div className='wrapper'>
      <div className='row'>
        <div className='col-6'>
      <h1>Use Effect - Real API Example</h1>
          {users.map((user) => (
            <ul key={user.id} className='card'>
              <li>{user.name}</li>
            </ul>
          ))}

        </div>
        <div className='col-6'>
          <h1>Use Effect - Axios Example</h1>
          {user1.map((user1) =>(
            <ul key={user1.id} className='card list-group list-group-horizontal'>
              <li className='p-2'>{user1.name} : </li>
              <li className='p-2'>{user1.email}</li>
            </ul>
          ))}
        </div>
        </div>
      
    
    </div>
  )
}

export default App
