import { useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import { getList, imageUrl, loggedInUser, nextId, saveList } from './data'
import StatusBadge from './StatusBadge'

export default function Details() {
  const { id } = useParams();               // id from the link /details/3
  const navigate = useNavigate();
  const user = loggedInUser();
  const [animals, setAnimals] = useState(getList('animals'));
  const [requests, setRequests] = useState(getList('requests'));
  const [message, setMessage] = useState('');
  const [error, setError] = useState(null);

  const animal = animals.find(a => a.id === +id);
  if (!animal) {
    return <div className="container mt-5 text-center"><h4>Animal not found</h4>
      <NavLink to="/animals">Back to animals</NavLink></div>
  }

  // Has this user already asked for this animal?
  const myRequest = user && requests.find(r => r.userId === user.id && r.animalId === animal.id);

  function sendRequest(event) {
    event.preventDefault();
    if (message.trim().length < 10) {
      setError('Please write at least 10 characters about why you want to adopt.');
      return;
    }
    const newRequest = {
      id: nextId(requests),
      userId: user.id,
      animalId: animal.id,
      date: new Date().toISOString().slice(0, 10),
      status: 'PENDING',
      message: message.trim(),
    };
    const newRequests = [...requests, newRequest];
    const newAnimals = animals.map(a => a.id === animal.id ? { ...a, status: 'PENDING' } : a);
    saveList('requests', newRequests);
    saveList('animals', newAnimals);
    setRequests(newRequests);
    setAnimals(newAnimals);
    alert('Adoption request sent for ' + animal.name + '!');
  }

  function deleteAnimal() {
    if (window.confirm(`Do you really want to delete '${animal.name}'?`)) {
      saveList('animals', animals.filter(a => a.id !== animal.id));
      saveList('requests', requests.filter(r => r.animalId !== animal.id));
      alert('Animal deleted successfully!');
      navigate('/animals');
    }
  }

  return (
    <div className="container mt-4">
      <NavLink to="/animals" className="text-decoration-none">&larr; Back to animals</NavLink>
      <div className="row g-4 mt-1">
        <div className="col-md-6">
          <img src={imageUrl(animal.image)} alt={animal.name} className="img-fluid rounded-4 ph-detail-img" />
        </div>
        <div className="col-md-6">
          <div className="d-flex align-items-center gap-3 mb-2">
            <h2 className="mb-0">{animal.name}</h2>
            <StatusBadge status={animal.status} />
          </div>
          <p className="text-muted">{animal.breed}</p>
          <table className="table table-sm w-auto">
            <tbody>
              <tr><th className="pe-4">Category</th><td>{animal.category}</td></tr>
              <tr><th className="pe-4">Age</th><td>{animal.age} {animal.age === 1 ? 'year' : 'years'}</td></tr>
              <tr><th className="pe-4">Gender</th><td>{animal.gender}</td></tr>
            </tbody>
          </table>
          <p>{animal.description}</p>

          {/* What you see below depends on who is logged in */}
          {!user &&
            <NavLink to="/login" className="btn ph-btn">Login to adopt</NavLink>
          }

          {user?.role === 'ROLE_ADMIN' &&
            <div className="d-flex gap-2">
              <NavLink to={`/update-animal/${animal.id}`} className="btn ph-btn">Update</NavLink>
              <button className="btn btn-outline-danger" onClick={deleteAnimal}>Delete</button>
            </div>
          }

          {user?.role === 'ROLE_USER' && myRequest &&
            <div className="alert alert-info">
              You requested {animal.name} on {myRequest.date}. Status: <StatusBadge status={myRequest.status} />
            </div>
          }

          {user?.role === 'ROLE_USER' && !myRequest && animal.status !== 'AVAILABLE' &&
            <div className="alert alert-secondary">
              {animal.name} is {animal.status === 'ADOPTED' ? 'already adopted' : 'requested by someone else'}.
            </div>
          }

          {user?.role === 'ROLE_USER' && !myRequest && animal.status === 'AVAILABLE' &&
            <form onSubmit={sendRequest} className="ph-box">
              <h5>Adopt {animal.name}</h5>
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <textarea className="form-control mb-2" rows="3" value={message}
                placeholder="Tell us about your home and why you want to adopt"
                onChange={(e) => { setMessage(e.target.value); setError(null); }}></textarea>
              <button type="submit" className="btn ph-btn">Send Adoption Request</button>
            </form>
          }
        </div>
      </div>
    </div>
  )
}
