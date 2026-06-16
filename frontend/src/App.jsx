import {Routes, Route} from 'react-router-dom';

import AddItemPage from './pages/AddItemPage';
import ViewTable from './pages/ViewTable';
import DeleteItemPage from './pages/DeleteItemPage';
import UpdateItemPage from './pages/UpdateItemPage';
import Navbar from './components/Navbar';
function App(){
    return (
        <div>
            <Navbar/>            
                <Routes>
                    <Route path='/' element = {<AddItemPage/>}></Route>
                    <Route path='/items' element = {<ViewTable/>}></Route>
                    <Route path='/items/delete' element = {<DeleteItemPage/>}></Route>
                    <Route path='/items/update' element = {<UpdateItemPage/>}></Route>
                </Routes>            
        </div>        
    );    
}

export default App;