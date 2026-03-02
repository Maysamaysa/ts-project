import type { ListProps } from "../App";

interface ListComponentProps {
    items: ListProps[];
}

export const List = ({ items, onDelete, onEdit }: ListComponentProps & { onDelete: (id: number) => void; onEdit: (id: number) => void }) => {
    const handleDelete = (id: number) => {
        onDelete(id);
    }
    const handleEdit = (id: number) => {
        onEdit(id);
    }

    return (
        <>
        {items.length !== 0 &&
        <h1>List</h1>
        }
        {items.map((item) => (
            <div key={item.id}>
                <p aria-label="FullName">Full Name: {item.fullName}</p>
                <p aria-label="Email">Email: {item.email}</p>
                <p aria-label="Age">Age: {item.age}</p>
                <p aria-label="Role">Role: {item.role}</p>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
                <button onClick={() => handleEdit(item.id)}>Edit</button>
            </div>
        ))}
        </>
    );
}