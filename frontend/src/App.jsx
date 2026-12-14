import { Navigate, Route, Routes } from 'react-router'
import { WajibLogin } from './auth'
import Layout from './components/Layout'
import { resources } from './resources'
import Login from './pages/Login'
import Profil from './pages/Profil'
import Register from './pages/Register'
import ResourcePage from './pages/ResourcePage'
import Streaming from './pages/Streaming'

function NotFound() {
  return <main className="not-found"><p className="eyebrow">404 · HALAMAN TIDAK DITEMUKAN</p><h1>Sepertinya halaman ini tidak ada.</h1><a className="button button-primary" href="/tv-series">Kembali ke katalog</a></main>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/tv-series" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Layout />}>
        <Route path="tv-series" element={<WajibLogin><Streaming /></WajibLogin>} />
        {resources.map((resource) => (
          <Route key={resource.path} path={resource.path.replace(/^\//, '')} element={<WajibLogin><ResourcePage resource={resource} /></WajibLogin>} />
        ))}
        <Route path="profil" element={<WajibLogin><Profil /></WajibLogin>} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
