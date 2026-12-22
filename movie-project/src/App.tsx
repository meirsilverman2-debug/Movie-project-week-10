import { Route, Routes } from 'react-router'
import './App.css'
import MainLayout from './Layout/MainLayout'
import HomePage from './Pages/HomePage'
import MoviesPage from './Pages/MoviesPage'
import MovieDetailsPage from './Pages/MovieDetailsPage'
import NotFoundPage from './Pages/NotFoundPage'
import FavoritesPage from './Pages/FavoritesPage'

function App() {

  return (
    <>
    <Routes>
      <Route element={<MainLayout/>}>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/' element={<MoviesPage/>}/>
        <Route path='/moviedetailes/:id' element={<MovieDetailsPage/>}/>
        <Route path='/favorites' element={<FavoritesPage/>}/>
      </Route>
         <Route path='*' element={<NotFoundPage/>}/>
    </Routes>
     </>
  )
}

export default App
