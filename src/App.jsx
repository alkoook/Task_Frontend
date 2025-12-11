import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/LoginTemp";
import Tasks from "./pages/Tasks"; // رح نعملها بعد شوي
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/tasks/create" element={<CreateTask />} />
        <Route path="/tasks/edit/:id" element={<EditTask />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
