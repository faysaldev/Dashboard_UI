import { useNavigate } from "react-router-dom";
import { Button } from "antd";
import { HomeOutlined } from "@ant-design/icons";

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md w-full">
        <div className="mb-6">
          <h1 className="text-9xl font-bold text-gray-800">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mt-4">
            Page Not Found
          </h2>
        </div>
        <p className="text-gray-600 mb-8">
          Sorry, the page you are looking for does not exist. It might have been
          moved or deleted.
        </p>
        <Button
          type="primary"
          icon={<HomeOutlined />}
          size="large"
          className="bg-red-600 border-red-600 hover:bg-red-700 hover:border-red-700"
          onClick={handleGoHome}
        >
          Go to Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
