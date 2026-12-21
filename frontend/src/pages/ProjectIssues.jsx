import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Button, Field, Input, Textarea, Select, Modal, IssuesTable, FilterBar, useIssueFilter } from '../components/ui'
import { projects, issues, users, STATUSES, PRIORITIES } from '../data/mock'

export default function ProjectIssues() {
  const { id } = useParams(); const p = projects.find((x) => x.id === id) ?? projects[0]
  const [q, setQ] = useState(''); const [s, setS] = useState('All statuses'); const [pr, setPr] = useState('All priorities'); const [open, setOpen] = useState(false)
  const rows = useIssueFilter(issues.filter((i) => i.project === p.id), q, s, pr)
  return (<>
    <div className="page-head"><div><div className="row"><h1>{p.name}</h1><span className="badge">{p.key}</span></div>
      <p className="muted">{p.description} · {p.members} members · {p.open} open issues</p></div>
      <Button icon={Plus} onClick={() => setOpen(true)}>Create issue</Button></div>
    <FilterBar query={q} setQuery={setQ} status={s} setStatus={setS} priority={pr} setPriority={setPr} placeholder="Search issues" />
    <IssuesTable rows={rows} />
    {open && <Modal title="Create issue" onClose={() => setOpen(false)}
      footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => setOpen(false)}>Create issue</Button></>}>
      <Field label="Title"><Input placeholder="Short summary of the problem" /></Field>
      <Field label="Description"><Textarea placeholder="Steps to reproduce, expected and actual behavior" /></Field>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
        <Field label="Status"><Select options={STATUSES} /></Field><Field label="Priority"><Select options={PRIORITIES} defaultValue="Medium" /></Field>
        <Field label="Assignee"><Select options={users.map((u) => ({ value: u.id, label: u.name }))} /></Field></div>
    </Modal>}
  </>)
}
