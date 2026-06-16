import { useState } from "react";
import UpdateItemForm from "../components/UpdateItemForm";
import React from "react";
function UpdateItemPage(){
    const [name,setName] = useState("");
    const [new_desc, setDescription] = useState("");
    const handleUpdate = async (e) => {
        e.preventDefault();

        if(!name) return alert("Please enter the name");
        if(!new_desc) return alert("Please enter the description");

        try{
            const response = await fetch("http://127.0.0.1:5000/api/items/update",
                {
                    method: "PUT",
                    headers: {"Content-Type" : "application/json"},
                    body: JSON.stringify({name,new_desc}),
                }
            );

            if(response.status == 200){
                alert("Item modified successfully");
                setName('');
                setDescription('');
            }
        }catch(error){
            console.error("Error connection to backend : ",error);
        }
    };
    return(
        <UpdateItemForm 
            name={name}
            description={new_desc}
            setName={setName}
            setDescription={setDescription}
            handleUpdate={handleUpdate}
        />
    );
}
export default UpdateItemPage;