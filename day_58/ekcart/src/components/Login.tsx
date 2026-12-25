import * as yup from 'yup'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import Swal from 'sweetalert2'
const Login = () => {
  const navigate = useNavigate()
  const rule = yup.object().shape({
    email: yup.string().required().email(),
    password: yup.string().required().min(6).max(10)
  })
  const { handleSubmit, register, formState: { errors } } = useForm({ resolver: yupResolver(rule) })
  const SaveData: any = async (data: any) => {
    try {
      const res = await axios.post('http://localhost:9000/login', data)
      if (res.data?.success) {
        Swal.fire({
          title: "Login",
          text: res?.data?.message,
          icon: "success"
        })
        localStorage.setItem('token', JSON.stringify(res?.data?.token))
        navigate('/view-products')
      }
      else {
        Swal.fire({
          title: "Login",
          text: res?.data?.message,
          icon: "error"
        })
      }
    } catch (err) {
      Swal.fire({
        title: "Login",
        text: "Internal server Error",
        icon: "error"
      })
    }
  }
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-3 mx-auto mt-5">
            <h1>Login Form</h1>
            <form onSubmit={handleSubmit(SaveData)}>
              <input type="text" {...register('email')} className='form-control mb-2' placeholder='Enter Your Email' />
              {errors.email && <p className='text-danger mb-2'>{errors.email.message}</p>}
              <input type="text" {...register('password')} className='form-control mb-2' placeholder='Enter Your Password' />
              {errors.password && <p className='text-danger mb-2'>{errors.password.message}</p>}
              <input type="submit" value="Login" className='form-control btn btn-info text-white' />
              <div className="text-center mt-3">
                Don't have an account?{' '}
                <Link to="/" className="btn btn-outline-primary">
                  Register
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login
