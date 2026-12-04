import Navbar from './Navbar'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
const rule = yup.object().shape({
    name: yup.string().required().min(2).max(18),
    email: yup.string().required().email(),
    password: yup.string().required().min(8).max(30)
})
const Register = () => {
    const navigate = useNavigate()
    const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(rule) })

    const SaveData = async (data) => {
        try {
            const res = await axios.post('http://localhost:8000/register', data)
            if (res?.data?.success) {
                Swal.fire({
                    title: "Register",
                    text: res?.data?.message,
                    icon: "success"
                })
                reset()
                navigate('/')

            } else {
                Swal.fire({
                    title: "Register",
                    text: res?.data?.message,
                    icon: "error"
                })
            }
        } catch (err) {
            Swal.fire({
                title: "Register",
                text: "Internal Server error",
                icon: "error"
            })
        }
    }

    return (

        < >
            <Navbar />
            <div className="row">
                <div className="col-sm-3 mx-auto mt-4">
                    <h1 > #Register<span className='text-danger'>Form</span> </h1>
                    <form onSubmit={handleSubmit(SaveData)}>
                        <input {...register('name')} type="text" className='form-control mb-1' placeholder='Enter Your Name' />
                        {errors.name && <p className='text-danger mb-2'>{errors.name.message}</p>}
                        <input {...register('email')} type="text" className='form-control mb-1' placeholder='Enter Your Email' />
                        {errors.email && <p className='text-danger mb-2'>{errors.email.message}</p>}
                        <input {...register('password')} type="text" className='form-control mb-1' placeholder='Enter Your Password' />
                        {errors.password && <p className='text-danger mb-2'>{errors.password.message}</p>}
                        <input type="submit" className='form-control btn btn-warning' />
                    </form>
                    <br />
                    <div>Already Have an Account ? <Link to='/'>Login</Link></div>
                </div>
            </div>
        </>
    )
}


export default Register
