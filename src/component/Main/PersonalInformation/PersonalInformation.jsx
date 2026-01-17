import { IoChevronBack, IoPencil } from "react-icons/io5";
import { Link } from "react-router-dom";
import { imageBaseUrl } from "../../../config/imageBaseUrl";
import { useSelector } from "react-redux";
import { Form } from "antd";
import { useEffect } from "react";
import CustomInput from "../../../utils/CustomInput";

const PersonalInformation = () => {
  const { user } = useSelector((state) => state.auth);
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      });
    }
  }, [user, form]);

  return (
    <div className="w-full p-6">
      {/* Back Button and Title */}
      <div className="flex items-center gap-2 mb-6">
        <Link to="/">
          <IoChevronBack className="text-2xl" />
        </Link>
        <h1 className="text-xl font-semibold">Personal Information</h1>
      </div>

      {/* Profile Section */}
      <div className="w-full max-w-md mx-auto bg-white p-6 rounded-lg shadow-sm border ">
        {/* Profile Picture + Edit Icon */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <img
              className="size-24 rounded-full border-2 border-gray-200"
              src={`${imageBaseUrl}${user?.image?.url}`}
              alt=""
            />
            <Link to="/settings/edit-personal-info">
              <div className="absolute bottom-0 right-0 bg-black rounded-full p-1 cursor-pointer">
                <IoPencil className="text-white text-xs" />
              </div>
            </Link>
          </div>
          <h1 className="mt-3 text-lg font-semibold">
            {user?.fullName || "User"}
          </h1>
          <h2 className="text-sm text-gray-500">{user?.role || "User"}</h2>
        </div>

        {/* Personal Details Form */}
        <Form form={form} layout="vertical" className="space-y-4">
          {/* Full Name */}
          <Form.Item label="Name" name="fullName" className="mb-0">
            <CustomInput placeholder="Enter your full name" readOnly />
          </Form.Item>

          {/* Email */}
          <Form.Item label="Email" name="email" className="mb-0">
            <CustomInput placeholder="Enter your email" readOnly />
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default PersonalInformation;
