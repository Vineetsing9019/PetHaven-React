import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, getList } from './data'
import Animal from './Animal'

export default function Animals() {
  const [searchParams] = useSearchParams();      // reads ?category=Dog from the link
  const [allAnimals] = useState(getList('animals'));
  const [shownAnimals, setShownAnimals] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [status, setStatus] = useState('');

  // Runs again every time name, category or status changes (dependency list)
  useEffect(() => {
    const text = name.toLowerCase();
    const result = allAnimals.filter(a =>
      (a.name.toLowerCase().includes(text) || a.breed.toLowerCase().includes(text)) &&
      (category === '' || a.category === category) &&
      (status === '' || a.status === status)
    );
    setShownAnimals(result);
  }, [name, category, status, allAnimals]);

  function clearFilters() {
    setName('');
    setCategory('');
    setStatus('');
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Animals</h2>

      <div className="ph-filters row g-2 mb-4">
        <div className="col-12 col-md-5">
          <input type="text" className="form-control" placeholder="Search by name or breed"
            value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-6 col-md-2">
          <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Any status</option>
            <option value="AVAILABLE">Available</option>
            <option value="PENDING">Pending</option>
            <option value="ADOPTED">Adopted</option>
          </select>
        </div>
        <div className="col-12 col-md-2 d-grid">
          <button className="btn btn-outline-secondary" onClick={clearFilters}>Clear</button>
        </div>
      </div>

      <p className="text-muted small">{shownAnimals.length} animal(s) found</p>
      <div className="row">
        {shownAnimals.length === 0
          ? <p className="text-center text-muted py-5">No animals match your search.</p>
          : shownAnimals.map(a => <Animal key={a.id} obj={a} />)
        }
      </div>
    </div>
  )
}
