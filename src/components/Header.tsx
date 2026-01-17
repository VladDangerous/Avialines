import Logo from '../assets/logo.svg';

const Header = () => {
    return (
      <header className="header">
        <div className="header-logo">
          <img src={Logo} alt="Логотип" className="header-logo-img" />
          <h1 className="header-title">Поиск авиабилетов</h1>
        </div>
      </header>
    );
  };
  
  export default Header;