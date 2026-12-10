import { NavLink } from 'react-router-dom'
import { categories, getList, imageUrl } from './data'
import Animal from './Animal'

export default function Home() {
  const animals = getList('animals');
  const available = animals.filter(a => a.status === 'AVAILABLE');
  const adopted = animals.filter(a => a.status === 'ADOPTED');

  return (
    <>
      {/* Hero */}
      <section className="ph-hero">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <h1 className="display-5 fw-bold mb-3">Give a pet a loving home</h1>
              <p className="lead mb-4">
                PetHaven connects animals that need a family with people who want one.
                Find your new friend and send an adoption request in a few clicks.
              </p>
              <NavLink to="/animals" className="btn btn-light btn-lg px-4">View Animals</NavLink>
            </div>
            <div className="col-lg-6">
              <div className="ph-hero-photos">
                <img src={imageUrl('bruno.jpg')} alt="Bruno" />
                <img src={imageUrl('kitty.jpg')} alt="Kitty" />
                <img src={imageUrl('mithu.jpg')} alt="Mithu" />
                <img src={imageUrl('bunny.jpg')} alt="Bunny" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Numbers */}
        <div className="row text-center my-4 g-3">
          <div className="col-4"><div className="ph-stat"><h3>{animals.length}</h3><span>Animals</span></div></div>
          <div className="col-4"><div className="ph-stat"><h3>{available.length}</h3><span>Available</span></div></div>
          <div className="col-4"><div className="ph-stat"><h3>{adopted.length}</h3><span>Adopted</span></div></div>
        </div>

        {/* Categories */}
        <h4 className="mt-5 mb-3">Browse by category</h4>
        <div className="d-flex flex-wrap gap-2">
          {categories.map(c =>
            <NavLink key={c} to={`/animals?category=${c}`} className="btn btn-outline-secondary rounded-pill px-4">{c}</NavLink>
          )}
        </div>

        {/* Some available animals */}
        <div className="d-flex justify-content-between align-items-center mt-5 mb-3">
          <h4 className="mb-0">Waiting for a home</h4>
          <NavLink to="/animals">See all</NavLink>
        </div>
        <div className="row">
          {available.slice(0, 4).map(a => <Animal key={a.id} obj={a} />)}
        </div>

        {/* How it works */}
        <h4 className="mt-4 mb-3">How adoption works</h4>
        <div className="row g-3">
          <div className="col-md-4"><div className="ph-step"><b>1. Find</b><p>Search animals by name, breed or category.</p></div></div>
          <div className="col-md-4"><div className="ph-step"><b>2. Request</b><p>Log in and send an adoption request with a message.</p></div></div>
          <div className="col-md-4"><div className="ph-step"><b>3. Take home</b><p>The admin approves it and the pet is yours.</p></div></div>
        </div>
      </div>
    </>
  )
}
