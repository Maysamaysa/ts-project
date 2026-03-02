interface TrashProps {
    fullName?: string;
    email?: string;
    age?: number;
    role?: string;
}

interface TrashComponentProps {
    items: TrashProps[];
    onRestore: (index: number) => void;
    onClearTrash: () => void;
}

export const Trash = ({ items, onRestore, onClearTrash }: TrashComponentProps) => {
    const handleRestore = (index: number) => {
        onRestore(index);
    }

    const handleClearTrash = () => {
        onClearTrash();
    }

    return (
        <>
        {items.length !== 0 &&
        <div>
            <h2> Trash Can</h2>
            {items.map((item, index) => (
                <div key={index}>
                    <p aria-label="FullNameTrash"><strong>Full Name:</strong> {item.fullName}</p>
                    <p aria-label="EmailTrash"><strong>Email:</strong> {item.email}</p>
                    <p aria-label="AgeTrash"><strong>Age:</strong> {item.age}</p>
                    <p aria-label="RoleTrash"><strong>Role:</strong> {item.role}</p>
                    <button onClick={() => handleRestore(item.id)}>Restore</button>
                </div>
            ))}
            <button onClick={handleClearTrash} >Clear</button>
        </div>
        }
        </>
    );
}
