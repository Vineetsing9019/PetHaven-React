import { NavLink } from 'react-router-dom'
import { imageUrl } from './data'
import StatusBadge from './StatusBadge'

// One animal card. The parent sends the animal as a prop: <Animal obj={animal} />
export default function Animal(props) {
  const animal = props.obj;

  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4">
      <div className="card h-100 ph-card">
        <img src={imageUrl(animal.image)} className="card-img-top ph-card-img" alt={animal.name} />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-1">
            <h5 className="card-title mb-0">{animal.name}</h5>
            <StatusBadge status={animal.status} />
          </div>
          <p className="text-muted small mb-2">{animal.breed} · {animal.category}</p>
          <p className="small mb-3">{animal.gender} · {animal.age} {animal.age === 1 ? 'year' : 'years'}</p>
          <NavLink to={`/details/${animal.id}`} className="btn ph-btn mt-auto">View Details</NavLink>
        </div>
      </div>
    </div>
  )
}
