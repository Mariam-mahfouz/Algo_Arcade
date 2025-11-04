import google_logo from "../assets/image.png";

const GoogleLogo = () => {
    return (
        <div className="google-logo d-flex align-items-center justify-content-center">
            <img src={google_logo} alt="Google Logo" className="img-fluid google-img" />
        </div>
    );
};

export default GoogleLogo;
