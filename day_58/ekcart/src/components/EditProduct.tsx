
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useEffect } from 'react';
const rule = yup.object().shape({
  title: yup.string().required(),
  price: yup.string().required(),
  category: yup.string().required(),
  pic: yup.mixed()
})
const EditProduct = () => {

  const navigate = useNavigate()
  const { state } = useLocation()
  useEffect(() => {
    setValue('title', state.title)
    setValue('price', state.price)
    setValue('category', state.category)
  }, [state])
  const { register, handleSubmit, setValue, formState: { errors } }: any = useForm({ resolver: yupResolver(rule) })
  const handleUpdate = async (data: any) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('price', data.price)
    formData.append('category', data.category)
    formData.append('pic', data.pic[0])
    try {
      const token: any = JSON.parse(localStorage.getItem('token') as any)
      const res = await axios.put(`http://localhost:9000/edit/${state._id}`, formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      if (res.data?.success) {
        Swal.fire({
          title: "Product Update",
          text: res?.data?.message,
          icon: "success"
        })
        navigate('/view-products')
      }
      else {
        Swal.fire({
          title: "Product Update",
          text: res?.data?.message,
          icon: "error"
        })
      }
    } catch (err) {
      Swal.fire({
        title: "Product Update",
        text: "Internal server Error",
        icon: "error"
      })
    }
  }
  return (
    <div>
      <div className="row">
        <div className="col-sm-5 mx-auto mt-4">
          <h1 className='text-center' >Update <span>Products</span> </h1>
          <form onSubmit={handleSubmit(handleUpdate)}>
            <input {...register('title')} type="text" className='form-control mb-1' placeholder='Enter  Name' />
            {errors.title && <p className='text-danger mb-2'>{errors.title.message}</p>}
            <input {...register('price')} type="text" className='form-control mb-1' placeholder='Enter  price' />
            {errors.price && <p className='text-danger mb-2'>{errors.price?.message}</p>}
            <input {...register('category')} type="text" className='form-control mb-1' placeholder='Enter  category' />
            {errors.category && <p className='text-danger mb-2'>{errors.category?.message}</p>}
            <input {...register('pic')} type="file" className='form-control mb-1' />
            {errors.pic && <p className='text-danger mb-2'>{errors.pic?.message}</p>}
            <button className='btn btn-primary w-100'>Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditProduct


