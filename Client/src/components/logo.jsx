import logo from "../assets/logo.png";

const Logo = () => {
    return (
        <div className="logo d-flex align-items-center justify-content-center">
            <img src={logo} alt="Logo" className="img-fluid logo-img" />
        </div>
    );
};

export default Logo;
