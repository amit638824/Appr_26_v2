
const Pagination = () => {

  return (
    <div className="container">
      <div className="row">
        <div className="col-sm-11 mx-auto mt-5">
          <h1 className="text-center ">Search & filter With Pagination</h1>
          <input className="form-control w-25 mb-3" type="text" placeholder="Search with name..." />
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
              {/* {data.map((item: any, ind) => {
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
                    <button  className="btn btn-danger text-light me-2">Delete</button>
                  </td>
                </tr>)
              })} */}

            </tbody>
          </table>
          <div className="d-flex">
            {/* limit */}
            <select className="form-control w-25 me-2">
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
            {/* pagination */}
            <button className="btn btn-warning text-light me-2 ">prev</button>
            <span className="mt-2"> 3</span>
            <button className="btn btn-warning text-light ms-2">next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pagination
