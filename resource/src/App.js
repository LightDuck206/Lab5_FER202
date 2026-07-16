import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import EmployeeDetail from "./pages/EmployeeDetail";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/employee/detail/:id" element={<EmployeeDetail />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;