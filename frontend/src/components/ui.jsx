import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STATUSES, PRIORITIES, userName } from '../data/mock'

export const Button = ({ variant = 'primary', size, block, icon: Icon, children, ...p }) => (
  <button className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${block ? 'btn-block' : ''}`} {...p}>
    {Icon && <Icon size={16} />}{children}
  </button>
)
export const Card = ({ to, children, ...p }) =>
  to ? <Link to={to} className="card link" {...p}>{children}</Link> : <div className="card" {...p}>{children}</div>
export const Field = ({ label, children }) => <div className="field"><label>{label}</label>{children}</div>
export const Input = (p) => <input className="input" {...p} />
export const Textarea = (p) => <textarea className="textarea" {...p} />
export const Select = ({ options, ...p }) => (
  <select className="select" {...p}>{options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}</select>
)
const statusClass = { 'To Do': 'todo', 'In Progress': 'progress', 'In Review': 'review', Done: 'done' }
export const StatusBadge = ({ value }) => <span className={`badge b-${statusClass[value]}`}><i className="dot" />{value}</span>
export const PriorityBadge = ({ value }) => <span className={`badge b-${value.toLowerCase()}`}><i className="dot" />{value}</span>
export const Avatar = ({ name, small }) => (
  <span className={`avatar ${small ? 'sm' : ''}`} title={name}>{name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</span>
)
export const Modal = ({ title, onClose, children, footer }) => (
  <div className="overlay" onClick={onClose}>
    <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
      <div className="row between"><h2>{title}</h2><Button variant="ghost" size="sm" onClick={onClose} aria-label="Close"><X size={16} /></Button></div>
      {children}
      <div className="row" style={{ justifyContent: 'flex-end' }}>{footer}</div>
    </div>
  </div>
)
export const IssuesTable = ({ rows }) => (
  <div className="table-wrap">
    <table className="table">
      <thead><tr><th>Issue</th><th>Status</th><th>Priority</th><th>Assignee</th><th>Updated</th></tr></thead>
      <tbody>{rows.map((i) => (
        <tr key={i.id}>
          <td><Link to={`/issues/${i.id}`}><span className="faint small">{i.id}</span>&nbsp; {i.title}</Link></td>
          <td><StatusBadge value={i.status} /></td><td><PriorityBadge value={i.priority} /></td>
          <td><div className="row"><Avatar small name={userName(i.assignee)} /><span className="small">{userName(i.assignee)}</span></div></td>
          <td className="faint small">{i.updated}</td>
        </tr>))}
        {!rows.length && <tr><td colSpan={5} className="muted" style={{ textAlign: 'center', padding: 32 }}>No issues match these filters.</td></tr>}
      </tbody>
    </table>
  </div>
)
export const FilterBar = ({ query, setQuery, status, setStatus, priority, setPriority, placeholder }) => (
  <div className="filters">
    <Input style={{ width: 280 }} placeholder={placeholder} value={query} onChange={(e) => setQuery(e.target.value)} />
    {setStatus && <Select value={status} onChange={(e) => setStatus(e.target.value)} options={['All statuses', ...STATUSES]} />}
    {setPriority && <Select value={priority} onChange={(e) => setPriority(e.target.value)} options={['All priorities', ...PRIORITIES]} />}
  </div>
)
export const useIssueFilter = (rows, query, status, priority) =>
  rows.filter((i) => (i.title + i.id).toLowerCase().includes(query.toLowerCase()) &&
    (status === 'All statuses' || i.status === status) && (priority === 'All priorities' || i.priority === priority))
