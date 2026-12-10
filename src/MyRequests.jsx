import { Navigate, NavLink } from 'react-router-dom'
import { getList, imageUrl, loggedInUser } from './data'
import StatusBadge from './StatusBadge'

export default function MyRequests() {
  const user = loggedInUser();
  if (!user) return <Navigate to="/login" />;     // only logged-in users

  const animals = getList('animals');
  const myRequests = getList('requests')
    .filter(r => r.userId === user.id)
    .sort((a, b) => b.date.localeCompare(a.date));  // newest first

  return (
    <div className="container mt-4">
      <h2 className="mb-3">My Requests</h2>
      {myRequests.length === 0 ?
        <div className="ph-box text-center py-5">
          <p className="mb-3">You have not sent any adoption request yet.</p>
          <NavLink to="/animals" className="btn ph-btn">Find a pet</NavLink>
        </div>
        :
        myRequests.map(r => {
          const animal = animals.find(a => a.id === r.animalId);
          return (
            <div key={r.id} className="ph-box d-flex gap-3 align-items-center mb-3">
              <img src={imageUrl(animal?.image)} alt="" className="ph-thumb" />
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <h5 className="mb-1">
                    {animal ? <NavLink to={`/details/${animal.id}`}>{animal.name}</NavLink> : 'Deleted animal'}
                  </h5>
                  <StatusBadge status={r.status} />
                </div>
                <p className="small text-muted mb-1">Requested on {r.date}</p>
                <p className="small mb-0">"{r.message}"</p>
              </div>
            </div>
          )
        })
      }
    </div>
  )
}
