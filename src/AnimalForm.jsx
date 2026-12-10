import { useForm } from 'react-hook-form'
import { categories } from './data'

// Same form for Add Animal and Update Animal.
// props.start = the values to fill in, props.onSave = function to call with the form data
export default function AnimalForm(props) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: props.start });

  return (
    <form onSubmit={handleSubmit(props.onSave)} noValidate className="ph-box">
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Name</label>
          <input className="form-control" {...register('name', { required: 'Name is required' })} />
          <small className="text-danger">{errors.name?.message}</small>
        </div>
        <div className="col-md-6">
          <label className="form-label">Breed</label>
          <input className="form-control" {...register('breed', { required: 'Breed is required' })} />
          <small className="text-danger">{errors.breed?.message}</small>
        </div>
        <div className="col-md-4">
          <label className="form-label">Category</label>
          <select className="form-select" {...register('category', { required: 'Choose a category' })}>
            <option value="">Choose...</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <small className="text-danger">{errors.category?.message}</small>
        </div>
        <div className="col-md-4">
          <label className="form-label">Age (years)</label>
          <input type="number" className="form-control"
            {...register('age', { required: 'Age is required', valueAsNumber: true, min: { value: 0, message: 'Age cannot be negative' }, max: { value: 30, message: 'Age looks too big' } })} />
          <small className="text-danger">{errors.age?.message}</small>
        </div>
        <div className="col-md-4">
          <label className="form-label">Gender</label>
          <select className="form-select" {...register('gender', { required: 'Choose a gender' })}>
            <option value="">Choose...</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          <small className="text-danger">{errors.gender?.message}</small>
        </div>
        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea rows="3" className="form-control"
            {...register('description', { required: 'Description is required', minLength: { value: 10, message: 'At least 10 characters' } })}></textarea>
          <small className="text-danger">{errors.description?.message}</small>
        </div>
        <div className="col-md-8">
          <label className="form-label">Photo link (optional)</label>
          <input className="form-control" placeholder="https://..." {...register('image')} />
        </div>
        <div className="col-md-4">
          <label className="form-label">Status</label>
          <select className="form-select" {...register('status')}>
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="PENDING">PENDING</option>
            <option value="ADOPTED">ADOPTED</option>
          </select>
        </div>
      </div>
      <button type="submit" className="btn ph-btn mt-4 px-4">{props.buttonText}</button>
    </form>
  )
}
