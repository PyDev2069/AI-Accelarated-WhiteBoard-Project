import { Link } from "react-router-dom";
function DeleteItemForm({name,handleDeleteItem,setName}){
    return(
        <div>
        <h1> Remove an element </h1>
            <form 
            style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}
            onSubmit={handleDeleteItem}>
                <label htmlFor="delete-name">Enter Name to Delete:</label>
                <input 
                    id="delete-name"
                    type="text" 
                    placeholder="e.g., Apple" 
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />
                <button type="submit" style={{ background: "red", color: "white", padding: "8px", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    Delete Item
                </button>
            </form>
            <Link to="/items">View Items</Link>
        </div>
    );
}
export default DeleteItemForm;