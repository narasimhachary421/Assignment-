const {useState, useEffect} = React;

const API = 'http://localhost:8000/api';

function App(){
  const [token, setToken] = useState(localStorage.getItem('access')||'');
  const [form, setForm] = useState({username:'',email:'',password:'',role:'user'});
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({title:'',description:''});

  useEffect(()=>{ if(token) fetchTasks(); }, [token]);

  function handleRegister(e){
    e.preventDefault();
    fetch(API+'/auth/register/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
      .then(r=>r.json()).then(console.log).catch(console.error);
  }

  function handleLogin(e){
    e.preventDefault();
    fetch(API+'/auth/login/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:form.username,password:form.password})})
      .then(r=>r.json()).then(data=>{ if(data.access){ localStorage.setItem('access', data.access); setToken(data.access);} else alert('Login failed'); }).catch(console.error);
  }

  function fetchTasks(){
    fetch(API+'/tasks/',{headers:{'Authorization':'Bearer '+token}})
      .then(r=>r.json()).then(setTasks).catch(console.error);
  }

  function createTask(e){
    e.preventDefault();
    fetch(API+'/tasks/',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify(newTask)})
      .then(r=>r.json()).then(()=>{setNewTask({title:'',description:''}); fetchTasks();}).catch(console.error);
  }

  function deleteTask(id){
    fetch(API+`/tasks/${id}/`,{method:'DELETE',headers:{'Authorization':'Bearer '+token}})
      .then(()=>fetchTasks()).catch(console.error);
  }

  return (
    <div>
      {!token ? (
        <div className="row">
          <div className="col-md-6">
            <h4>Register</h4>
            <form onSubmit={handleRegister}>
              <input className="form-control mb-2" placeholder="username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} />
              <input className="form-control mb-2" placeholder="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
              <input type="password" className="form-control mb-2" placeholder="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
              <select className="form-select mb-2" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="user">User</option><option value="admin">Admin</option></select>
              <button className="btn btn-primary">Register</button>
            </form>
          </div>
          <div className="col-md-6">
            <h4>Login</h4>
            <form onSubmit={handleLogin}>
              <input className="form-control mb-2" placeholder="username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} />
              <input type="password" className="form-control mb-2" placeholder="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
              <button className="btn btn-success">Login</button>
            </form>
          </div>
        </div>
      ) : (
        <div>
          <div className="d-flex justify-content-between align-items-center">
            <h4>Dashboard</h4>
            <div>
              <button className="btn btn-secondary me-2" onClick={()=>{localStorage.removeItem('access'); setToken(''); setTasks([]);}}>Logout</button>
              <button className="btn btn-info" onClick={fetchTasks}>Refresh</button>
            </div>
          </div>
          <hr />
          <form className="mb-3" onSubmit={createTask}>
            <input className="form-control mb-2" placeholder="Title" value={newTask.title} onChange={e=>setNewTask({...newTask,title:e.target.value})} />
            <textarea className="form-control mb-2" placeholder="Description" value={newTask.description} onChange={e=>setNewTask({...newTask,description:e.target.value})}></textarea>
            <button className="btn btn-primary">Create Task</button>
          </form>
          <ul className="list-group">
            {tasks.map(t=>(<li key={t.id} className="list-group-item d-flex justify-content-between align-items-start"><div><strong>{t.title}</strong><div className="small">{t.description}</div></div><div><button className="btn btn-sm btn-danger" onClick={()=>deleteTask(t.id)}>Delete</button></div></li>))}
          </ul>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
