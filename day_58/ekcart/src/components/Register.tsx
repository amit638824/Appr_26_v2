import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'
const rule = yup.object().shape({
    name: yup.string().required().min(2).max(18),
    email: yup.string().required().email(),
    phone: yup.string().required().max(10),
    password: yup.string().required().min(6).max(10)
})
const Register = () => {
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(rule) })
    const handleRegister = async (data: any) => {
        try{
            const res =await axios.post('http://localhost:9000/register',data)
            if(res.data?.success){
                Swal.fire({
                    title:"Resgistration",
                    text:res?.data?.message,
                    icon:"success" 
                })
                navigate('/login')
            }
            else{
                 Swal.fire({
                    title:"Resgistration",
                    text:res?.data?.message,
                    icon:"error" 
                })
            }
        }catch(err){
             Swal.fire({
                    title:"Resgistration",
                    text:"Internal server Error",
                    icon:"error" 
                })
        }
       

    }
    return (
        <div>
            <div className="row">
                <div className="col-sm-3 mx-auto mt-4">
                    <h1 className='text-center' >Registration <span>Form</span> </h1>
                    <form onSubmit={handleSubmit(handleRegister)}>
                        <input {...register('name')} type="text" className='form-control mb-1' placeholder='Enter Your Name' />
                        {errors.name && <p className='text-danger mb-2'>{errors.name.message}</p>}
                        <input {...register('email')} type="text" className='form-control mb-1' placeholder='Enter Your Email' />
                        {errors.email && <p className='text-danger mb-2'>{errors.email.message}</p>}
                        <input {...register('phone')} type="text" className='form-control mb-1' placeholder='Enter Your phone' />
                        {errors.phone && <p className='text-danger mb-2'>{errors.phone.message}</p>}
                        <input {...register('password')} type="text" className='form-control mb-1' placeholder='Enter Your Password' />
                        {errors.password && <p className='text-danger mb-2'>{errors.password.message}</p>}
                        <input type="submit" value={"Register"} className='form-control btn btn-info text-white' />
                    </form>
                    <br />
                    <div>Already Have an Account ? <Link to='/login' className='btn btn-outline-warning'>Login</Link></div>
                </div>
            </div>
        </div>
    )
}

export default Register
