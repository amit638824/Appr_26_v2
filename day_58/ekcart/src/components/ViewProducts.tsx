import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"

const ViewProducts = () => {
  const navigate = useNavigate()
  const [data, setData] = useState([])
  useEffect(() => {
    fetchData()
  }, [])
  const fetchData = async () => {
    const token = JSON.parse(localStorage.getItem('token') as any)
    const res = await axios.get('http://localhost:9000/get-product', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    setData(res.data.result)
  }

  const handleEdit = (item: any) => {
    navigate(`/edit-products/${item._id}`, { state: item })
  }
  const handlDelete = async (item: any) => {
    const isTrue = confirm('Are you sure want to delete ?')
    if (isTrue) {
      try {
        const token: any = JSON.parse(localStorage.getItem('token') as any)
        const res = await axios.delete(`http://localhost:9000/delete/${item._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (res.data?.success) {
          Swal.fire({
            title: "Product Delete",
            text: res?.data?.message,
            icon: "success"
          })
          fetchData()
        }
        else {
          Swal.fire({
            title: "Product Delete",
            text: res?.data?.message,
            icon: "error"
          })
        }
      } catch (err) {
        Swal.fire({
          title: "Product Delete",
          text: "Internal server Error",
          icon: "error"
        })
      }
    }
  }
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-sm-11 mx-auto mt-5">
            <table className="table">
              <thead className="table-dark">
                <tr>
                  <th>Sr No.</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>pic</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item: any, ind) => {
                  return (<tr>
                    <td>{ind + 1}</td>
                    <td>{item.title}</td>
                    <td>{item.price}</td>
                    <td>{item.category}</td>
                    <td>
                      <img height={50} width={60} src={`http://localhost:9000/img/${item.pic}`} alt="image not found" />
                    </td>
                    <td>
                      <button onClick={() => handleEdit(item)} className="btn btn-warning text-light me-2">Edit</button>
                      <button onClick={() => handlDelete(item)} className="btn btn-danger text-light me-2">Delete</button>
                    </td>
                  </tr>)
                })}

              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewProducts
