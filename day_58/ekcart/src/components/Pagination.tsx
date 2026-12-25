import axios from "axios";
import { useEffect, useState } from "react"

const Pagination = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(2);
  const [data, setData] = useState([])
  const [totalPage, setTotalPage] = useState(1)
  const [totalRecords, setTotalRecords] = useState(0)
  useEffect(() => {
    fetchData()
  }, [limit, page, search])

  const fetchData = async () => {

    const token: any = JSON.parse(localStorage.getItem('token') as any)
    const res = await axios.get(`http://localhost:9000/pagination?limit=${limit}&page=${page}&search=${search}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    setData(res.data.result.data);
    setTotalPage(res.data.result.totalPage)
    setTotalRecords(res.data.result.totalRecord)
  }


  return (
    <div className="container">
      <div className="row">
        <div className="col-sm-11 mx-auto mt-5">
          <h1 className="text-center ">Search & filter With Pagination</h1>
          <input onChange={(e) => setSearch(e.target.value)} className="form-control w-25 mb-3" type="text" placeholder="Search with name..." />
          <table className="table" >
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
                    <button className="btn btn-warning text-light me-2">Edit</button>
                    <button className="btn btn-danger text-light me-2">Delete</button>
                  </td>
                </tr>)
              })}

            </tbody>
          </table>
          <div className="d-flex">
            <div className="me-3 mt-2">
              Showing {(page - 1) * limit + 1} - {limit * page} of {totalRecords}

            </div>
            {/* limit */}
            <select onChange={(e: any) => { setLimit(e.target.value); setPage(1) }} className="form-control w-25 me-2">
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="5">5</option>
            </select>
            {/* pagination */}
            <button onClick={() => setPage(page - 1)} disabled={page == 1} className="btn btn-warning text-light me-2 ">prev</button>
            <span className="mt-2">{page}</span>
            <button onClick={() => setPage(page + 1)} disabled={totalPage == page} className="btn btn-warning text-light ms-2">next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pagination
