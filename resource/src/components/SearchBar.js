import { Form } from "react-bootstrap";

const SearchBar = ({ searchTerm, handleSearch }) => {
    return (
        <Form.Group className="mb-3">
            <Form.Control
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={handleSearch}
            />
        </Form.Group>
    );
};

export default SearchBar;