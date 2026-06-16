// Add page component.
import { useState} from "react";
import { Link } from "react-router-dom";
import ItemAddForm from "../components/ItemAddForm";
import React from "react";
function AddItemPage(){
     const [name, setName] = useState("");
     const [description, setDescription] = useState("");
     const handleAddItem = async (e) => {
        e.preventDefault();

        if (!name) return alert("Please enter a name");
        if (!description) return alert("Please enter a description");

        try {
        const response = await fetch("http://127.0.0.1:5000/api/items", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, description }),
        });

        if (response.status == 201) {
            alert("Item added successfully");
            setName("");
            setDescription("");
        }        
        } catch (error) {
        console.error(" Error connecting to backend : ", error);
        }
    };
    return (
      <ItemAddForm
        name={name}
        description={description}
        setName={setName}
        setDescription={setDescription}
        handleAddItem={handleAddItem}
      />
  );
}

export default AddItemPage;