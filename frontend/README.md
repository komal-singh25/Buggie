# Buggie UI
React + Vite frontend. `npm install && npm run dev`.

- `src/styles/tokens.css` – colors, type, spacing, radii (edit here to retheme)
- `src/components/ui.jsx` – Button, Card, Field, Input, Select, Badge, Avatar, Modal, IssuesTable
- `src/components/Layout.jsx` – shared Sidebar + Topbar (all app screens)
- `src/pages/*` – Dashboard, Projects, ProjectIssues, IssueDetails, MyIssues, Auth (login/register)
- `src/data/mock.js` – replace with your Express/Mongo API calls

Routes: `/` `/projects` `/projects/:id` `/issues/:id` `/my-issues` `/login` `/register`
To merge into an existing client: copy `src/` folders, add `lucide-react react-router-dom`, import both CSS files in your entry.
