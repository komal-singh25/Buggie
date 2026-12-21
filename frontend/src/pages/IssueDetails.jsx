import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Button, Card, Field, Select, Textarea, Avatar, StatusBadge } from '../components/ui'
import { issues, users, me, userName, STATUSES, PRIORITIES } from '../data/mock'

export default function IssueDetails() {
  const { id } = useParams(); const issue = issues.find((i) => i.id === id) ?? issues[0]
  const [status, setStatus] = useState(issue.status); const [priority, setPriority] = useState(issue.priority); const [assignee, setAssignee] = useState(issue.assignee)
  return (
    <div className="detail">
      <div className="col" style={{ gap: 24 }}>
        <div><p className="small faint">{issue.id}</p><h1>{issue.title}</h1></div>
        <Card><h3>Description</h3><p className="muted" style={{ marginTop: 8 }}>Users who return after their session expires are sent back to /login, which immediately redirects to the dashboard and repeats. Clearing local storage fixes it. Expected: the refresh token is used or the user lands on the login form once.</p></Card>
        <div className="col"><h2>Activity</h2>
          {[['Priya Nair', 'changed status to In Progress', '2h ago'], ['Alex Rivera', 'created this issue', 'Yesterday']].map(([u, t, w]) => (
            <div className="activity" key={t}><Avatar small name={u} /><div><p className="small"><b>{u}</b> <span className="muted">{t}</span></p><p className="small faint">{w}</p></div></div>))}
          <Card><div className="col"><Textarea placeholder="Leave a comment" /><div><Button size="sm">Comment</Button></div></div></Card>
        </div>
      </div>
      <Card style={{ alignSelf: 'start' }}>
        <div className="prop"><span className="small muted">Status</span><Select style={{ width: 150 }} value={status} onChange={(e) => setStatus(e.target.value)} options={STATUSES} /></div>
        <div className="prop"><span className="small muted">Priority</span><Select style={{ width: 150 }} value={priority} onChange={(e) => setPriority(e.target.value)} options={PRIORITIES} /></div>
        <div className="prop"><span className="small muted">Assignee</span><Select style={{ width: 150 }} value={assignee} onChange={(e) => setAssignee(e.target.value)} options={users.map((u) => ({ value: u.id, label: u.name }))} /></div>
        <div className="prop"><span className="small muted">Reporter</span><div className="row"><Avatar small name={me.name} /><span className="small">{me.name}</span></div></div>
      </Card>
    </div>
  )
}
