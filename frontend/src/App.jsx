import {BrowserRouter, Routes, Route} from 'react-router-dom';

import AddItemPage from './pages/AddItemPage';
import ViewTable from './pages/ViewTable';
import DeleteItemPage from './pages/DeleteItemPage';

function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element = {<AddItemPage/>}></Route>
                <Route path='/items' element = {<ViewTable/>}></Route>
                <Route path='/items/delete' element = {<DeleteItemPage/>}></Route>
            </Routes>
        </BrowserRouter>
    );    
}

export default App;