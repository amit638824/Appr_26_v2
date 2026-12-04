import React from 'react'
import Navbar from './Navbar'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link } from 'react-router-dom';
import * as yup from 'yup';
const rule = yup.object().shape({ 
    email: yup.string().required().email(),
    password: yup.string().required().min(8).max(30)
})
const Login = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(rule) })

    const SaveData = (data) => {
        console.log(data, "############");
        reset()
    }

    return (
        < >
         <Navbar />
            <div className="row">
                <div className="col-sm-3 mx-auto mt-4">
                    <h1 > #Login<span className='text-danger'>Form</span> </h1>
                    <form onSubmit={handleSubmit(SaveData)}>
                         <input {...register('email')} type="text" className='form-control mb-1' placeholder='Enter Your Email' />
                        {errors.email && <p className='text-danger mb-2'>{errors.email.message}</p>}
                        <input {...register('password')} type="text" className='form-control mb-1' placeholder='Enter Your Password' />
                        {errors.password && <p className='text-danger mb-2'>{errors.password.message}</p>}
                        <input type="submit" className='form-control btn btn-warning' />
                    </form>
                    <br />
                    <div>Not Have an Account ? <Link to='/register'>Register</Link></div>
                </div>
            </div>
        </>
    )
}


export default Login
