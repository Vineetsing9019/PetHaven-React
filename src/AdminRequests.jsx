import { useState } from 'react'
import { Navigate, NavLink } from 'react-router-dom'
import { getList, imageUrl, loggedInUser, resetData, saveList } from './data'
import StatusBadge from './StatusBadge'

export default function AdminRequests() {
  const user = loggedInUser();
  const [requests, setRequests] = useState(getList('requests'));
  const [animals, setAnimals] = useState(getList('animals'));
  const [show, setShow] = useState('PENDING');      // which tab is open
  if (user?.role !== 'ROLE_ADMIN') return <Navigate to="/login" />;   // only admin

  const users = getList('users');
  const shown = requests
    .filter(r => show === 'ALL' || r.status === show)
    .sort((a, b) => b.date.localeCompare(a.date));

  // Save both lists and refresh the page
  function save(newRequests, newAnimals) {
    saveList('requests', newRequests);
    saveList('animals', newAnimals);
    setRequests(newRequests);
    setAnimals(newAnimals);
  }

  // Approve: request APPROVED, animal ADOPTED, other requests for the same animal REJECTED
  function approve(request) {
    const newRequests = requests.map(r => {
      if (r.id === request.id) return { ...r, status: 'APPROVED' };
      if (r.animalId === request.animalId && r.status === 'PENDING') return { ...r, status: 'REJECTED' };
      return r;
    });
    const newAnimals = animals.map(a => a.id === request.animalId ? { ...a, status: 'ADOPTED' } : a);
    save(newRequests, newAnimals);
  }

  // Reject: request REJECTED, animal AVAILABLE again (if nobody else is waiting)
  function reject(request) {
    const newRequests = requests.map(r => r.id === request.id ? { ...r, status: 'REJECTED' } : r);
    const othersWaiting = newRequests.some(r => r.animalId === request.animalId && r.status === 'PENDING');
    const newAnimals = animals.map(a =>
      a.id === request.animalId && a.status === 'PENDING' && !othersWaiting ? { ...a, status: 'AVAILABLE' } : a);
    save(newRequests, newAnimals);
  }

  function doReset() {
    if (window.confirm('Put all animals, users and requests back to the starting data?')) {
      resetData();
      setRequests(getList('requests'));
      setAnimals(getList('animals'));
    }
  }

  const tabs = ['PENDING', 'APPROVED', 'REJECTED', 'ALL'];

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Adoption Requests</h2>

      <ul className="nav nav-pills ph-pills mb-3">
        {tabs.map(t =>
          <li key={t} className="nav-item">
            <button className={'nav-link' + (show === t ? ' active' : '')} onClick={() => setShow(t)}>
              {t.charAt(0) + t.slice(1).toLowerCase()}
              {' '}({t === 'ALL' ? requests.length : requests.filter(r => r.status === t).length})
            </button>
          </li>
        )}
      </ul>

      {shown.length === 0 && <p className="text-muted py-4">No requests here.</p>}

      {shown.map(r => {
        const animal = animals.find(a => a.id === r.animalId);
        const person = users.find(u => u.id === r.userId);
        return (
          <div key={r.id} className="ph-box d-flex flex-wrap gap-3 align-items-center mb-3">
            <img src={imageUrl(animal?.image)} alt="" className="ph-thumb" />
            <div className="flex-grow-1">
              <div className="d-flex gap-2 align-items-center flex-wrap">
                <h5 className="mb-0">
                  {animal ? <NavLink to={`/details/${animal.id}`}>{animal.name}</NavLink> : 'Deleted animal'}
                </h5>
                <StatusBadge status={r.status} />
              </div>
              <p className="small text-muted mb-1">
                By <b>{person?.name}</b> ({person?.email}, {person?.phone}) on {r.date}
              </p>
              <p className="small mb-0">"{r.message}"</p>
            </div>
            {r.status === 'PENDING' &&
              <div className="d-flex gap-2">
                <button className="btn ph-btn" onClick={() => approve(r)}>Approve</button>
                <button className="btn btn-outline-danger" onClick={() => reject(r)}>Reject</button>
              </div>
            }
          </div>
        )
      })}

      <button className="btn btn-link text-muted small mt-3 px-0" onClick={doReset}>Reset demo data</button>
    </div>
  )
}
