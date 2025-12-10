import { Route, Routes } from 'react-router'
import './App.css'
import { Provider } from 'react-redux'
import Home from './pages/Home/Home'
import Login from './pages/Home/Login/Login'
import { store } from './store/store'

function App() {

  return (
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      
    </Provider>
  )
}

export default App
