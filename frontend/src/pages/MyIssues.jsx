import { useState } from 'react'
import { IssuesTable, FilterBar, useIssueFilter } from '../components/ui'
import { issues, me } from '../data/mock'

export default function MyIssues() {
  const [q, setQ] = useState(''); const [s, setS] = useState('All statuses'); const [pr, setPr] = useState('All priorities')
  const rows = useIssueFilter(issues.filter((i) => i.assignee === me.id), q, s, pr)
  return (<>
    <div><h1>My issues</h1><p className="muted">Issues assigned to you.</p></div>
    <FilterBar query={q} setQuery={setQ} status={s} setStatus={setS} priority={pr} setPriority={setPr} placeholder="Search my issues" />
    <IssuesTable rows={rows} />
  </>)
}
