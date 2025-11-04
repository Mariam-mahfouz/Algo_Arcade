import IllustrationSection from "../Components/IllustrationSection";
import LoginForm from "../Components/login-form";

const LoginPage = () => {
    return (
        <div className="container-fluid p-0">
            <div className="row g-0 vh-100">
                <div className="col-12 col-md-6 d-flex">
                    <IllustrationSection />
                </div>

                <div className="col-12 col-md-6 d-flex align-items-center justify-content-center bg-white">
                    <LoginForm />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
