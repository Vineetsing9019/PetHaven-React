import { useForm } from 'react-hook-form'
import { NavLink, useNavigate } from 'react-router-dom'
import { getList, nextId, saveList } from './data'

export default function Register() {
  const { register, handleSubmit, setError, formState: { errors } } = useForm();
  const navigate = useNavigate();

  function doRegister(formData) {
    const users = getList('users');
    const email = formData.email.trim().toLowerCase();
    if (users.find(u => u.email === email)) {
      setError('email', { message: 'This email is already registered' });
      return;
    }
    const newUser = {
      id: nextId(users),
      name: formData.name.trim(),
      email: email,
      password: formData.password,
      phone: formData.phone,
      role: 'ROLE_USER',          // new accounts are always normal users
    };
    saveList('users', [...users, newUser]);
    alert('Registered successfully! Please login.');
    navigate('/login');
  }

  return (
    <div className="container">
      <div className="ph-form-box mx-auto mt-5">
        <form onSubmit={handleSubmit(doRegister)} noValidate>
          <h3 className="mb-3">Create account</h3>

          <div className="mb-3">
            <label className="form-label">Full name</label>
            <input className="form-control" {...register('name', { required: 'Name is required', minLength: { value: 3, message: 'At least 3 letters' } })} />
            <small className="text-danger">{errors.name?.message}</small>
          </div>

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input type="email" className="form-control" {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
            <small className="text-danger">{errors.email?.message}</small>
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input className="form-control" {...register('phone', { required: 'Phone is required', pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter a 10 digit mobile number' } })} />
            <small className="text-danger">{errors.phone?.message}</small>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })} />
            <small className="text-danger">{errors.password?.message}</small>
          </div>

          <button type="submit" className="btn ph-btn w-100">Register</button>
          <p className="text-center small mt-3 mb-0">
            Already have an account? <NavLink to="/login">Login</NavLink>
          </p>
        </form>
      </div>
    </div>
  )
}
