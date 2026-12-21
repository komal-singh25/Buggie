// Replace with API calls (e.g. axios -> /api/projects, /api/issues)
export const me = { id: 'u1', name: 'Alex Rivera', email: 'alex@buggie.dev' }
export const users = [me, { id: 'u2', name: 'Priya Nair' }, { id: 'u3', name: 'Sam Okafor' }, { id: 'u4', name: 'Mei Chen' }]
export const projects = [
  { id: 'p1', key: 'WEB', name: 'Web App', description: 'Customer-facing React client', open: 14, total: 52, members: 5 },
  { id: 'p2', key: 'API', name: 'Core API', description: 'Express and MongoDB services', open: 9, total: 38, members: 4 },
  { id: 'p3', key: 'MOB', name: 'Mobile', description: 'React Native companion app', open: 21, total: 40, members: 3 },
  { id: 'p4', key: 'DOC', name: 'Docs', description: 'Developer documentation site', open: 3, total: 18, members: 2 },
]
export const issues = [
  { id: 'WEB-142', title: 'Login redirect loops on expired token', status: 'In Progress', priority: 'Urgent', assignee: 'u1', project: 'p1', updated: '2h ago' },
  { id: 'WEB-141', title: 'Dashboard stats flicker on first load', status: 'To Do', priority: 'Medium', assignee: 'u2', project: 'p1', updated: '5h ago' },
  { id: 'API-87', title: 'Add pagination to /issues endpoint', status: 'In Review', priority: 'High', assignee: 'u1', project: 'p2', updated: 'Yesterday' },
  { id: 'API-85', title: 'Rate limit auth routes', status: 'To Do', priority: 'High', assignee: 'u3', project: 'p2', updated: 'Yesterday' },
  { id: 'MOB-33', title: 'Push notifications not delivered on Android', status: 'In Progress', priority: 'High', assignee: 'u4', project: 'p3', updated: '2d ago' },
  { id: 'WEB-139', title: 'Update empty state copy', status: 'Done', priority: 'Low', assignee: 'u1', project: 'p1', updated: '3d ago' },
]
export const activity = [
  { id: 1, user: 'Priya Nair', text: 'moved WEB-141 to To Do', time: '2h ago' },
  { id: 2, user: 'Sam Okafor', text: 'commented on API-85', time: '4h ago' },
  { id: 3, user: 'Alex Rivera', text: 'created WEB-142', time: 'Yesterday' },
  { id: 4, user: 'Mei Chen', text: 'closed MOB-30', time: 'Yesterday' },
]
export const STATUSES = ['To Do', 'In Progress', 'In Review', 'Done']
export const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent']
export const userName = (id) => users.find((u) => u.id === id)?.name ?? 'Unassigned'
