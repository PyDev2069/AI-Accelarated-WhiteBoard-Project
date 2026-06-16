import { Link } from "react-router-dom";
function Navbar(){
    return (
        <div>      
            <Link to="/">Add Item</Link> 
            <Link to="/items">View Items</Link>
            <Link to="/items/delete">Delete Item</Link>
            <Link to="/items/update">Update Item</Link>
        </div>
    );    
}
export default Navbar;