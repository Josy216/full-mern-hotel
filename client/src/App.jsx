import {Routes, Route} from "react-router-dom";
import Header from "./Header";
import User from "./components/user/User";
import Adminmenu from "./components/admin/Adminmenu";
import Addmenu from "./components/addmenu/Addmenu";
import Edit from "./components/addmenu/Edit";

function App() {
  return (
    <div>
      
        <Header />
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/admin" element={<Adminmenu />} />
        <Route path="/addmenu" element={<Addmenu />} />
        <Route path="/editmenu/:id" element={<Edit />} />
      </Routes>
    </div>
  )
}

export default App
