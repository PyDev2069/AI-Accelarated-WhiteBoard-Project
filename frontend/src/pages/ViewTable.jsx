import {useState, useEffect} from "react";
import ItemTable from "../components/ItemTable";
import { Link } from "react-router-dom";
import React from "react";
function ViewTable(){
    const [items, setItems] = useState([]);
    const fetchItems = async (e) => {    
        try{
            const response = await fetch(
                "http://127.0.0.1:5000/api/items"
            );
            const data = await response.json();
            console.log(data);
            setItems(data);
        } catch(error){
            console.error("Error fetching items : ",error);
        }
    };
    useEffect(()=>{
        fetchItems();
    },[])
    return (
        <div>
            <Link to="/">Add Item</Link>
            <h1> Items List</h1>
            <ItemTable items={items}/>
        </div>
    )
}

export default ViewTable;
