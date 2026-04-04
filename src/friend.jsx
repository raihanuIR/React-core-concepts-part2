import { use } from "react"
import './App.css'
import Friends from "./friends";

export default function Friend({ fetchFriend }) {

    const friend = use(fetchFriend);

    return (
        <div className="user-card10">
            <h1>Friends List : {friend.length}</h1>
            {

                friend.map(friend => <Friends friend ={friend} />)

            }
        </div>
    )
}