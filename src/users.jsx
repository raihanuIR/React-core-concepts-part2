import { use } from 'react';
import './App.css'

export default function Users({ fetchUsers }) {

    const users = use(fetchUsers);

    return (
        <div className="user-card10">
            <h1 >Users: {users.length}</h1>
        </div>
    )
}
