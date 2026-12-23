import Register from './components/Register.tsx'
import Navbar from './components/Navbar.tsx'
import Login from './components/Login.tsx'
import { Routes, Route, useLocation } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import CreateProducts from './components/CreateProducts.tsx'
import EditProduct from './components/EditProduct.tsx'
import ViewProducts from './components/ViewProducts.tsx'
import Layout from './components/Layout.tsx'
import Pagination from './components/Pagination.tsx'
const App = () => {
  const { pathname } = useLocation()
  const paths = ['/', '/login']
  return (
    <>
      {paths.includes(pathname) && <Navbar />}
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/view-products" element={<Layout><ViewProducts /></Layout>} />
        <Route path="/create-products" element={<Layout><CreateProducts /></Layout>} />
        <Route path="/edit-products/:_id" element={<Layout><EditProduct /></Layout>} />
        <Route path="/pagination" element={<Layout><Pagination /></Layout>} />
      </Routes>


    </>
  )
}

export default App
