import { Table, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const EmployeeList = ({ employees, getDepartmentName, getEmployeeProjects, handleDelete }) => {
    return (
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Salary</th>
                    <th>Gender</th>
                    <th>Department</th>
                    <th>Dependents</th>
                    <th>Projects (Total Hours)</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees.map((emp, index) => (
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{`${emp.empName.lastName} ${emp.empName.firstName}`}</td>
                        <td>{emp.empSalary.toLocaleString()}</td>
                        <td>{emp.empGender}</td>
                        <td>{getDepartmentName(emp.depId)}</td>
                        <td>{emp.dependents ? emp.dependents.length : 0}</td>
                        <td>{getEmployeeProjects(emp.id)}</td>
                        <td>
                            <Link to={`/employee/detail/${emp.id}`} className="btn btn-info btn-sm me-2">
                                Detail
                            </Link>
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={() => handleDelete(emp.id)}
                            >
                                Delete
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default EmployeeList;