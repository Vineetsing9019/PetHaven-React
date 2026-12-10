export default function AboutUs() {
  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">About PetHaven</h2>
      <p>
        PetHaven is a pet adoption website. People can see animals that need a home,
        search them by name, breed or category, and send an adoption request.
        The admin checks every request and approves or rejects it.
      </p>
      <h5 className="mt-4">Who can do what</h5>
      <table className="table">
        <thead><tr><th>Role</th><th>Can do</th></tr></thead>
        <tbody>
          <tr><td>Visitor</td><td>View and search animals, register</td></tr>
          <tr><td>User</td><td>Send adoption requests, see My Requests</td></tr>
          <tr><td>Admin</td><td>Add, update and delete animals, approve or reject requests</td></tr>
        </tbody>
      </table>
      <h5 className="mt-4">Built with</h5>
      <p>React 19, Vite, React Router, React Hook Form and Bootstrap 5. Data is saved in the browser (localStorage).</p>
    </div>
  )
}
