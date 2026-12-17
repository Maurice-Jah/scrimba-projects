import lauraImg from '../assets/laura.png';

function Header() {
  return (
    <header>
      <div className="imageCard">
        <img src={lauraImg} alt="logo" className="logo" />
      </div>
    </header>
  );
}

export default Header;
