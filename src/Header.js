
import React from 'react';
import './Header.css';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import MenuIcon from '@mui/icons-material/Menu';

function Header({ cartCount }) {
  return (
    <header className="siteHeader">
      <div className="header">
        <img
          className="header__logo"
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon Logo"
        />

        <div className="header__delivery">
          <span className="header__optionLineOne">Deliver to</span>
          <span className="header__optionLineTwo">India</span>
        </div>

        <div className="header__search">
          <select className="header__searchSelect" aria-label="Search category">
            <option>All</option>
            <option>Books</option>
            <option>Electronics</option>
          </select>
          <input className="header__searchInput" type="text" placeholder="Search Amazon Clone..." />
          <SearchIcon className="header__searchIcon" />
        </div>

        <div className="header__nav">
          <div className="header__option">
            <span className="header__optionLineOne">Hello Guest</span>
            <span className="header__optionLineTwo">Sign In</span>
          </div>
          <div className="header__option">
            <span className="header__optionLineOne">Returns</span>
            <span className="header__optionLineTwo">& Orders</span>
          </div>
          <div className="header__optionBasket">
            <ShoppingBasketIcon />
            <span className="header__optionLineTwo header__basketCount">
              {cartCount}
            </span>
          </div>
        </div>
      </div>

      <nav className="header__menu">
        <button className="header__menuAll" type="button">
          <MenuIcon fontSize="small" />
          <span>All</span>
        </button>
        <a href="#deals">Today's Deals</a>
        <a href="#customer">Customer Service</a>
        <a href="#registry">Registry</a>
        <a href="#gift">Gift Cards</a>
        <a href="#sell">Sell</a>
      </nav>
    </header>
  );
}
export default Header;
