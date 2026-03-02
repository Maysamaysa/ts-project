import { useEffect, useState } from "react";
import "./App.css";
import { Form } from "./components/Form";
import { List } from "./components/List";
import { Trash } from "./components/Trash";
import axios from "axios";

export interface ListProps {
  id?: number;
  fullName?: string;
  age?: number;
  email?: string;
  role?: string;
}

function App() {
  const [listItems, setListItems] = useState<ListProps[]>([]);
  const [trashItems, setTrashItems] = useState<ListProps[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<ListProps | null>(null);
  const [showTrash, setShowTrash] = useState(false);

  const getUserAccount = async () => {
    const Users = await axios.get("http://localhost:3000/user/");
    setListItems(Users.data);
  };

  useEffect(() => {
    getUserAccount();
  }, []);

  const handleAddItem = async (item: ListProps) => {
    const payload = {
        fullName: item.fullName,
        email: item.email,
        age: item.age,
        role: item.role,
      };
    if (editingIndex !== null) {
      console.log("pp",item)
      await axios.patch("http://localhost:3000/user/" + item.id, payload);
      setEditingIndex(null);
      setEditingData(null);
    } else {
      await axios.post("http://localhost:3000/user/", payload);
    }
    getUserAccount();
  };

  const handleDelete = async (index: number) => {
    const deletedItem = trashItems.filter((item) => item.id === index);
    console.log(deletedItem)
    setTrashItems([...trashItems, deletedItem[0]]);
    console.log("trash",trashItems)
    await axios.delete("http://localhost:3000/user/" + index);
    getUserAccount();
  };

  const handleEdit = async (index: number) => {
    setEditingIndex(index);
    const editItem = await axios.get('http://localhost:3000/user/'+index)
    setEditingData(editItem.data);
  };

  const handleRestore = (index: number) => {
    const restoredItem = trashItems.filter((item) => item.id === index);
    const newTrash = trashItems.filter((item) => item.id !== index);
    setTrashItems(newTrash);
    handleAddItem(restoredItem[0]);
    getUserAccount();
  };

  const handleClearTrash = () => {
    setTrashItems([]);
  };

  return (
    <>
      <Form onSubmit={handleAddItem} initialData={editingData} />
      {trashItems.length > 0 && (
        <button onClick={() => setShowTrash(!showTrash)}>
          {showTrash ? "Hide Trash" : "Show Trash"}
        </button>
      )}
      <List items={listItems} onDelete={handleDelete} onEdit={handleEdit} />
      {showTrash && (
        <Trash
          items={trashItems}
          onRestore={handleRestore}
          onClearTrash={handleClearTrash}
        />
      )}
    </>
  );
}

export default App;
