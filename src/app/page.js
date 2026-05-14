import Link from 'next/link';

export default function Home() {
  const exercises = [
    { id: 1, title: '1. Smart Counter', desc: 'Basic useState with limits' },
    { id: 2, title: '2. Register Form', desc: 'Controlled inputs & validation' },
    { id: 3, title: '3. User Search', desc: 'Filter array with useEffect' },
    { id: 4, title: '4. Todo App', desc: 'Sync state with localStorage' },
    { id: 5, title: '5. User List API', desc: 'Fetch API with loading/error states' },
    { id: 6, title: '6. Timer', desc: 'setInterval with refs and cleanup' },
    { id: 7, title: '7. Shopping Cart', desc: 'Derived state & useMemo totals' },
    { id: 8, title: '8. Product Filter', desc: 'Advanced useMemo filtering/sorting' },
    { id: 9, title: '9. Focus Input', desc: 'useRef to control DOM elements' },
    { id: 10, title: '10. Task Reducer', desc: 'useReducer for complex state' },
    { id: 11, title: '11. Theme Context', desc: 'Context API for global state' },
    { id: 12, title: '12. Auth Context', desc: 'Context API for authentication' },
    { id: 13, title: '13. Custom useForm', desc: 'Reusable form logic' },
    { id: 14, title: '14. Custom useFetch', desc: 'Reusable fetch logic' },
    { id: 15, title: '15. User Dashboard', desc: 'Integration of all hooks' },
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>React Hooks Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Complete set of 15 practice exercises for modern React.</p>
      </header>
      
      <div className="dashboard-grid">
        {exercises.map((ex) => (
          <Link href={`/exercises/ex${ex.id}`} key={ex.id} className="glass exercise-card">
            <div>
              <h3>{ex.title}</h3>
              <p>{ex.desc}</p>
            </div>
            <span className="tag">Exercise {ex.id}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
