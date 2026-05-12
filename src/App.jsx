import { useState, useEffect } from "react";
import "./App.css";

function App() {
	const [users, setUsers] = useState([]);

	useEffect(() => {
		async function fetchUsers() {
			try {
				const response = await fetch(
					"https://api.freeapi.app/api/v1/public/randomusers",
				);
				const data = await response.json();
				if (data.success) {
					setUsers(data.data.data);
				}
			} catch (error) {
				console.error("Error fetching users:", error);
			}
		}

		fetchUsers();
	}, []);

	return (
		<div>
			<h1>Random Users</h1>
			<div className="user-container">
				{users &&
					users.map((user, index) => (
						<div key={index} className="user-card">
							<img
								src={user.picture.medium}
								alt={`${user.name.first} ${user.name.last}`}
								className="user-avatar"
							/>
							<div className="user-info">
								<h3>
									{user.name.first} {user.name.last}
								</h3>
								<p>
									<strong>Email:</strong> {user.email}
								</p>
								<p>
									<strong>Phone:</strong> {user.phone}
								</p>
								<p>
									<strong>Gender:</strong> {user.gender}
								</p>
							</div>
						</div>
					))}
			</div>
		</div>
	);
}

export default App;
