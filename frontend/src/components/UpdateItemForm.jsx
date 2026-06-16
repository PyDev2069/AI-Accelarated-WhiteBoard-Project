import { Link } from "react-router-dom";
function UpdateItemForm({name,setName,new_desc,setDescription,handleUpdate}){
    return (
        <div>
            <form 
                onSubmit={handleUpdate}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    maxWidth: "300px",
                }}>
                <input 
                    type="text"
                    placeholder="Enter the item name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />
                <input 
                    type="text"
                    placeholder="Enter the new item description"
                    value={new_desc}
                    onChange={(e)=>setDescription(e.target.value)}
                />
                <button type="submit">Update Changes</button>
            </form>
            <Link to="/items">View Items</Link>
        </div>
    );
}
export default UpdateItemForm;