import { Link } from "react-router-dom";
function ItemAddForm({name,setName,description,setDescription,handleAddItem}) {
    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h1>Add an Item</h1>

        <form
            onSubmit={handleAddItem}
            style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "300px",
            }}
        >
            <input
            type="text"
            placeholder="Enter item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
            <input
            type="text"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit">Submit Item</button>
        </form>
        <Link to="/items">View Items</Link>
        <Link to="/items/delete">Delete Item</Link>
        </div>
    );
}
export default ItemAddForm;