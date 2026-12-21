import { Card, Avatar } from '../components/ui'
import { projects, activity, issues, me } from '../data/mock'

export default function Dashboard() {
  const mine = issues.filter((i) => i.assignee === me.id && i.status !== 'Done').length
  const stats = [['Open issues', projects.reduce((a, p) => a + p.open, 0)], ['Assigned to me', mine], ['In progress', issues.filter((i) => i.status === 'In Progress').length], ['Closed this week', 12]]
  return (<>
    <div className="page-head"><div><h1>Dashboard</h1><p className="muted">Here's what's happening across your projects.</p></div></div>
    <div className="grid g4">{stats.map(([l, v]) => <Card key={l}><p className="small muted">{l}</p><p className="stat-value">{v}</p></Card>)}</div>
    <div className="grid g2">
      <div className="col"><h2>Recent projects</h2>
        {projects.slice(0, 3).map((p) => (
          <Card key={p.id} to={`/projects/${p.id}`}>
            <div className="row between"><h3>{p.name}</h3><span className="small faint">{p.open} open</span></div>
            <p className="small muted" style={{ margin: '4px 0 12px' }}>{p.description}</p>
            <div className="progress"><div style={{ width: `${((p.total - p.open) / p.total) * 100}%` }} /></div>
          </Card>))}
      </div>
      <div className="col"><h2>Recent activity</h2>
        <Card><div className="col">{activity.map((a) => (
          <div className="activity" key={a.id}><Avatar small name={a.user} />
            <div><p className="small"><b>{a.user}</b> <span className="muted">{a.text}</span></p><p className="small faint">{a.time}</p></div></div>))}</div></Card>
      </div>
    </div>
  </>)
}
