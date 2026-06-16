import { useState } from "react";
import DeleteItemForm from "../components/DeleteItemForm";
import React from "react";
function DeleteItemPage(){
    const [name,setName] = useState('');
    const handleDeleteItem = async (e) => {
        e.preventDefault();

        if(!name) return alert('Please enter a name')
        try{
            const response = await fetch("http://127.0.0.1:5000/api/items/delete",{
                method: "DELETE",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify({name}),
            });
            if (response.status == 200){
                alert("Item deleted successfully");
                setName('');
            }
        }catch(error){
            console.error("Error occurred : ",error);
        }
    }
    return(
        <DeleteItemForm
            name={name}
            handleDeleteItem={handleDeleteItem}
            setName={setName}
        />
    )
}

export default DeleteItemPage;