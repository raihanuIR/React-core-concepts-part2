import './App.css'

export default function Friends({ friend }) {

    const { name, email, phone } = friend;
    return (
        <div className="friend-card">
            <h4>Name: {name}</h4>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>

        </div>
    )
}