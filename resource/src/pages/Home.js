import { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import EmployeeList from "../components/EmployeeList";
import SearchBar from "../components/SearchBar";
import DepartmentFilter from "../components/DepartmentFilter";

const Home = () => {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workons, setWorkons] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDeps, setSelectedDeps] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                const [empRes, depRes, projRes, workonRes] = await Promise.all([
                    axios.get("http://localhost:9999/employees"),
                    axios.get("http://localhost:9999/departments"),
                    axios.get("http://localhost:9999/projects"),
                    axios.get("http://localhost:9999/workons")
                ]);

                const sortedEmployees = empRes.data.sort((a, b) => b.empSalary - a.empSalary);
                setEmployees(sortedEmployees);
                setDepartments(depRes.data);
                setProjects(projRes.data);
                setWorkons(workonRes.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, []);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleFilterChange = (depId) => {
        setSelectedDeps(prev =>
            prev.includes(depId) ? [] : [depId]
        );
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            try {
                await axios.delete(`http://localhost:9999/employees/${id}`);
                const newEmployees = employees.filter(emp => emp.id !== id);
                setEmployees(newEmployees);
            } catch (error) {
                console.error("Error deleting employee:", error);
            }
        }
    };

    const getDepartmentName = (depId) => {
        const department = departments.find(dep => dep.id == depId);
        return department ? department.depName : "N/A";
    };

    const getEmployeeProjects = (employeeId) => {
        const employeeWorkons = workons.filter(w => w.empId == employeeId);
        if (employeeWorkons.length === 0) {
            return "Has not participated";
        }

        return employeeWorkons.map(workon => {
            const project = projects.find(p => p.id == workon.proId);
            if (project) {
                return `${project.proName} (${workon.workHours} hours)`;
            }
            return null;
        }).filter(Boolean).join('; ');
    };

    const filteredEmployees = employees
        .filter(emp => {
            const fullName = `${emp.empName.firstName} ${emp.empName.lastName}`;
            return fullName.includes(searchTerm);
        })
        .filter(emp => {
            return selectedDeps.length === 0 || selectedDeps.includes(String(emp.depId));
        });

    return (
        <Container fluid>
            <h1 className="my-4 text-center">Employee Management</h1>
            <Row>
                <Col md={3}>
                    <SearchBar searchTerm={searchTerm} handleSearch={handleSearch} />
                    <DepartmentFilter
                        departments={departments}
                        selectedDeps={selectedDeps}
                        handleFilterChange={handleFilterChange}
                    />
                </Col>
                <Col md={9}>
                    {loading ? <p>Loading...</p> : (
                        <EmployeeList
                            employees={filteredEmployees}
                            getDepartmentName={getDepartmentName}
                            getEmployeeProjects={getEmployeeProjects}
                            handleDelete={handleDelete}
                        />
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default Home;