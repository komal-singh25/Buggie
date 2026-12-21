import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectIssues from './pages/ProjectIssues'
import IssueDetails from './pages/IssueDetails'
import MyIssues from './pages/MyIssues'
import Auth from './pages/Auth'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/register" element={<Auth mode="register" />} />
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectIssues />} />
        <Route path="issues/:id" element={<IssueDetails />} />
        <Route path="my-issues" element={<MyIssues />} />
      </Route>
    </Routes>
  )
}
