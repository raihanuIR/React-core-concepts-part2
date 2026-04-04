import Counter from './counter';
import Batsman from './Batsman';
import Users from './users';
import Friends from './friend';
import './App.css'
import { Suspense } from 'react';

// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
//   .then(response => response.json())
//   .then(data => (data))

const fetchFriend = fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(data => (data))


function App() {


  return (
    <div className="container">
      <h1>Vite + React</h1>

      {/* <Suspense fallback={<div>Loading...</div>}>
        <Users fetchUsers = {fetchUsers} />
      </Suspense> */}

      <Suspense fallback={<div>Loading friends...</div>}>
        <Friends fetchFriend={fetchFriend} />
      </Suspense>

      <Counter />
      <Batsman />


    </div>
  )
}

export default App