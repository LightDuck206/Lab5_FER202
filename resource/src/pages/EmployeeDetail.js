import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Container, Card, ListGroup, Table, Button, Spinner, Alert } from "react-bootstrap";

const EmployeeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [department, setDepartment] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch employee
                const empResponse = await axios.get(`http://localhost:9999/employees/${id}`);
                const empData = empResponse.data;
                setEmployee(empData);

                // Fetch department
                const depResponse = await axios.get(`http://localhost:9999/departments/${empData.depId}`);
                setDepartment(depResponse.data);

                // Fetch workons and projects
                const workonsResponse = await axios.get(`http://localhost:9999/workons?empId=${empData.empId}`);
                const projectIds = workonsResponse.data.map(w => w.proId);

                if (projectIds.length > 0) {
                    const projectResponses = await Promise.all(
                        projectIds.map(proId => axios.get(`http://localhost:9999/projects/${proId}`))
                    );
                    const projectsData = projectResponses.map(res => res.data);
                    const projectsWithHours = projectsData.map(proj => {
                        const workon = workonsResponse.data.find(w => w.proId === proj.id);
                        return { ...proj, workHours: workon.workHours };
                    });
                    setProjects(projectsWithHours);
                }

            } catch (err) {
                setError("Failed to fetch employee data. You will be redirected to the home page.");
                setTimeout(() => {
                    navigate("/");
                }, 3000);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id, navigate]);

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading Information...</span>
                </Spinner>
                <p>Loading Information...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger">{error}</Alert>
            </Container>
        );
    }

    if (!employee) {
        return null; // Should be handled by error state
    }

    return (
        <Container className="my-4">
            <Card>
                <Card.Header as="h2">Employee Details</Card.Header>
                <Card.Body>
                    <Card.Title>{`${employee.empName.firstName} ${employee.empName.lastName}`}</Card.Title>
                    <ListGroup variant="flush">
                        <ListGroup.Item><strong>Employee ID:</strong> {employee.id}</ListGroup.Item>
                        <ListGroup.Item><strong>Gender:</strong> {employee.empGender}</ListGroup.Item>
                        <ListGroup.Item><strong>Date of Birth:</strong> {employee.empBirthdate}</ListGroup.Item>
                        <ListGroup.Item><strong>Salary:</strong> {employee.empSalary.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}</ListGroup.Item>
                        <ListGroup.Item><strong>Department:</strong> {department ? department.depName : 'N/A'}</ListGroup.Item>
                    </ListGroup>

                    <h4 className="mt-4">Dependents</h4>
                    {employee.dependents && employee.dependents.length > 0 ? (
                        <Table striped bordered hover size="sm">
                            <thead>
                                <tr>
                                    <th>Full Name</th>
                                    <th>Date of Birth</th>
                                    <th>Relationship</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employee.dependents.map((dep, index) => (
                                    <tr key={index}>
                                        <td>{dep.fullName}</td>
                                        <td>{dep.birthDate}</td>
                                        <td>{dep.relationship}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    ) : (
                        <p>No dependents</p>
                    )}

                    <h4 className="mt-4">Projects</h4>
                    {projects.length > 0 ? (
                        <ListGroup>
                            {projects.map(proj => (
                                <ListGroup.Item key={proj.id}>
                                    {proj.proName} - Assigned hours: {proj.workHours} hours
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    ) : (
                        <p>Has not participated in any project</p>
                    )}

                    <Link to="/">
                        <Button variant="secondary" className="mt-4">
                            Back to Home
                        </Button>
                    </Link>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default EmployeeDetail;