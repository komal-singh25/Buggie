import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, Card, Input, Textarea, Field, Modal } from '../components/ui'
import { projects } from '../data/mock'

export default function Projects() {
  const [q, setQ] = useState(''); const [open, setOpen] = useState(false)
  const list = projects.filter((p) => (p.name + p.key).toLowerCase().includes(q.toLowerCase()))
  return (<>
    <div className="page-head"><div><h1>Projects</h1><p className="muted">{projects.length} projects in this workspace.</p></div>
      <Button icon={Plus} onClick={() => setOpen(true)}>Create project</Button></div>
    <div className="filters"><Input style={{ width: 280 }} placeholder="Search projects" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <div className="grid g3">{list.map((p) => (
      <Card key={p.id} to={`/projects/${p.id}`}>
        <div className="row between"><h3>{p.name}</h3><span className="badge">{p.key}</span></div>
        <p className="small muted" style={{ margin: '8px 0 16px' }}>{p.description}</p>
        <div className="row between small faint"><span>{p.open} open of {p.total}</span><span>{p.members} members</span></div>
      </Card>))}</div>
    {open && <Modal title="Create project" onClose={() => setOpen(false)}
      footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => setOpen(false)}>Create project</Button></>}>
      <Field label="Name"><Input placeholder="e.g. Web App" /></Field>
      <Field label="Key"><Input placeholder="WEB" maxLength={5} /></Field>
      <Field label="Description"><Textarea placeholder="What is this project about?" /></Field>
    </Modal>}
  </>)
}
