import { Form } from "antd";
import { useEffect, useState, useRef } from "react";
import { IoChevronBack, IoCameraOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useUpdateUserMutation } from "../../../redux/features/profile/profileApi";
import CustomInput from "../../../utils/CustomInput";
import { imageBaseUrl } from "../../../config/imageBaseUrl";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../../redux/features/auth/authSlice";

const EditInformation = () => {
  const { user } = useSelector((state) => state.auth);
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [updateProfileInfo, { isLoading }] = useUpdateUserMutation();

  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(
    user?.image ? `${imageBaseUrl}${user.image.url}` : null
  );
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      });
    }
  }, [user, form]);

  const handleImageChange = (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const newImageUrl = URL.createObjectURL(file);
      setImageFile(file);
      setImageUrl(newImageUrl);
    }
  };

  const handleDivClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const onFinish = async (values) => {
    const formData = new FormData();
    formData.append("fullName", values.fullName);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const response = await updateProfileInfo(formData);
      if (response.error) {
        toast.error(response.error.data.message);
      }
      if (response.data) {
        dispatch(updateUser({ user: response?.data?.attributes }));
        toast.success("Profile updated successfully!");
        navigate("/settings/personal-info");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Something went wrong while updating your profile.");
    }
  };

  return (
    <div className="w-full p-6">
      {/* Back Button and Title */}
      <div className="flex items-center gap-2 mb-6">
        <Link to="/settings/personal-info">
          <IoChevronBack className="text-2xl" />
        </Link>
        <h1 className="text-xl font-semibold">Edit Personal Information</h1>
      </div>

      {/* Edit Card */}
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-sm">
        {/* Profile Picture + Edit Overlay */}
        <div className="flex flex-col items-center mb-6">
          <div
            className="relative w-24 h-24 cursor-pointer"
            onClick={handleDivClick}
          >
            {imageUrl ? (
              <img
                className="rounded-full w-full h-full object-cover border-2 border-gray-200"
                src={imageUrl}
                alt="Profile Preview"
              />
            ) : (
              <div className="bg-[#c6dadc] flex flex-col items-center justify-center rounded-full w-full h-full">
                <IoCameraOutline size={30} className="text-white" />
                <span className="text-xs text-white mt-1">Upload</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300">
              <p className="text-white text-xs">Change Image</p>
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            style={{ display: "none" }}
          />
          <h1 className="mt-3 text-lg font-semibold">
            {user?.fullName || "User"}
          </h1>
          <h2 className="text-sm text-gray-500">{user?.role || "User"}</h2>
        </div>

        {/* Edit Form */}
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          className="space-y-4"
        >
          {/* Full Name */}
          <Form.Item name="fullName" className="mb-0">
            <CustomInput placeholder="Name" />
          </Form.Item>

          {/* Email */}
          <Form.Item name="email" className="mb-0">
            <CustomInput placeholder="Email" />
          </Form.Item>
          {/* Save Button */}
          <button
            loading={isLoading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg"
            onClick={() => alert("Saved")}
          >
            Save
          </button>
        </Form>
      </div>
    </div>
  );
};

export default EditInformation;
