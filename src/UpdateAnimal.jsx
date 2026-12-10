import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { getList, loggedInUser, saveList } from './data'
import AnimalForm from './AnimalForm'

export default function UpdateAnimal() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = loggedInUser();
  if (user?.role !== 'ROLE_ADMIN') return <Navigate to="/login" />;   // only admin

  const animals = getList('animals');
  const animal = animals.find(a => a.id === +id);
  if (!animal) return <Navigate to="/animals" />;

  function updateAnimal(formData) {
    saveList('animals', animals.map(a => a.id === animal.id ? { ...formData, id: animal.id } : a));
    alert(formData.name + ' updated successfully!');
    navigate(`/details/${animal.id}`);
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">Update {animal.name}</h2>
      <AnimalForm start={animal} onSave={updateAnimal} buttonText="Save Changes" />
    </div>
  )
}
