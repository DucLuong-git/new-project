import { Toaster } from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import Layout from "./layouts/Layout"
import List from "./pages/List"
import Add from "./pages/Add"
import Edit from "./pages/Edit"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Detail from "./pages/Detail"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="notes" element={<List />} />
          <Route path="notes/add" element={<Add/>} />
          <Route path="notes/edit/:id" element={<Edit/>} />
          <Route path="notes/detail/:id" element={<Detail/>} />
        </Route>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
      <Toaster />
    </>
  )
}

export default App
