import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './pages/home/index';
import Form from './pages/form/index';
import Header from './components/Header/index';
import { useEffect } from "react";
import api from './utils/api';
import { useDispatch } from "react-redux";
import { setError, setLoading, setJobs } from "./redux/slices/jobSlice";
const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setLoading())
    api.get("/jobs")
      .then((res) => dispatch(setJobs(res.data)))
      .catch((err) => dispatch(setError(err)));
  }, [dispatch]);
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/job/:mode" element={<Form />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App