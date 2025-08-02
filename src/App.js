import './App.css';
import { Navbar } from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Shop } from './Pages/Shop';
import { ShopCategory } from './Pages/ShopCategory';
import { Product } from './Pages/Product';
import { About } from './Pages/About';
import { ContactUs } from './Pages/ContactUs';
import { Cart } from './Pages/Cart';
import {LoginSignup} from './Pages/LoginSignup';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/kurtis' element={<ShopCategory />} />
          <Route path='/about' element={<About />} />
          <Route path='/contactus' element={<ContactUs />} />         
          <Route path='/product' element={<Product />}/>
            <Route path='/:productId' element={<Product />}/>
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
