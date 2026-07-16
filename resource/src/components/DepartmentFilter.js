import { Form } from "react-bootstrap";

const DepartmentFilter = ({ departments, selectedDeps, handleFilterChange }) => {
    return (
        <div>
            <h5>Filter by Department</h5>
            <Form>
                {departments.map(dep => (
                    <Form.Check
                        key={dep.id}
                        type="checkbox"
                        id={`dep-${dep.id}`}
                        label={dep.depName}
                        checked={selectedDeps.includes(dep.id)}
                        onChange={() => handleFilterChange(dep.id)}
                    />
                ))}
            </Form>
        </div>
    );
};

export default DepartmentFilter;