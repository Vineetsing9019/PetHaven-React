import { Navigate, useNavigate } from 'react-router-dom'
import { getList, loggedInUser, nextId, saveList } from './data'
import AnimalForm from './AnimalForm'

export default function AddAnimal() {
  const navigate = useNavigate();
  const user = loggedInUser();
  if (user?.role !== 'ROLE_ADMIN') return <Navigate to="/login" />;   // only admin

  function addAnimal(formData) {
    const animals = getList('animals');
    const newAnimal = { ...formData, id: nextId(animals) };
    saveList('animals', [...animals, newAnimal]);
    alert(newAnimal.name + ' added successfully!');
    navigate(`/details/${newAnimal.id}`);
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">Add Animal</h2>
      <AnimalForm start={{ status: 'AVAILABLE', image: '' }} onSave={addAnimal} buttonText="Add Animal" />
    </div>
  )
}
