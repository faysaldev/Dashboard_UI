import { useState } from "react";
import { Button, ConfigProvider, Modal, Table, Input } from "antd";
import moment from "moment";
import { IoMdEye } from "react-icons/io";
import { SearchOutlined } from "@ant-design/icons";
import { BiFilterAlt } from "react-icons/bi";

const AllSellers = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const showModal = (record) => {
    setSelectedSeller(record);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedSeller(null);
  };

  // Sample Seller Data
  const data = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    sellerId: `SELLER-${i + 1000}`,
    sellerName: "Afzana Hamid Khan",
    email: "afsanahamani@gmail.com",
    sellerType: "individual", // or "company"
    category: "boosting",
    dateOfBirth: "2004-02-27",
    nationality: "Bangladeshi",
    streetAddress: "Saver",
    city: "Dhaka",
    country: "Bangladesh",
    zipCode: "1827",
    image: { url: "https://randomuser.me/api/portraits/men/1.jpg" },
    date: "2024-10-11T21:09:00",
    idFront: { url: "https://via.placeholder.com/150" },
    idBack: { url: "https://via.placeholder.com/150" },
    selfieWithId: { url: "https://via.placeholder.com/150" },
  }));

  const columns = [
    {
      title: "#SL",
      dataIndex: "si",
      key: "si",
      width: 80,
      render: (_, __, index) => `0${index + 1}`,
    },
    {
      title: "Seller Name",
      dataIndex: "sellerName",
      key: "sellerName",
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={record.image.url}
            alt="seller"
            className="w-8 h-8 rounded-full object-cover"
          />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Seller Type",
      dataIndex: "sellerType",
      key: "sellerType",
    },
    {
      title: "Time & Date",
      dataIndex: "date",
      key: "date",
      render: (text) => moment(text).format("DD MMM YY, h:mmA"),
    },
    {
      title: "Actions",
      key: "action",
      render: (_, record) => (
        <IoMdEye
          onClick={() => showModal(record)}
          className="text-gray-800 hover:text-blue-600 cursor-pointer text-lg"
        />
      ),
    },
  ];

  const filteredData = data.filter((item) =>
    item.sellerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full mt-5">
      {/* Header with Search, Filter & Add Button */}
      <div className="md:flex items-center justify-between mb-5">
        <h1 className="text-xl font-semibold text-gray-800">All Sellers</h1>
        <div className="md:flex space-y-5 md:space-y-0 md:space-x-3">
          <Input
            placeholder="search seller name"
            prefix={<SearchOutlined />}
            allowClear
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: 240,
              height: 40,
              borderRadius: "10px",
              background: "#fff",
            }}
          />
          <div className="flex items-center space-x-3">
            <Button
              icon={<BiFilterAlt />}
              type="default"
              style={{
                width: 120,
                height: 40,
                borderRadius: "10px",
                border: "1px solid #ddd",
                display: "flex",
                alignItems: "center",
              }}
            >
              Filter : Month
            </Button>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <ConfigProvider
        theme={{
          components: {
            Table: {
              headerBg: "#020E12",
              headerColor: "#FFF",
              headerBorderRadius: 8,
            },
          },
        }}
      >
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: false,
          }}
          scroll={{ x: 1100 }}
          bordered={false}
          className="rounded-lg shadow-sm overflow-hidden"
        />
      </ConfigProvider>

      {/* Modal data show */}
      <Modal
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        centered
        width={800}
      >
        <div className="text-black">
          <h1 className="-mt-3 text-2xl font-semibold mb-4">Seller Details</h1>

          <div className="space-y-3">
            <div className="flex justify-between">
              <p className="font-medium">Profile Image:</p>
              <img
                src={
                  selectedSeller?.image?.url || "https://via.placeholder.com/50"
                }
                alt="Seller"
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Seller Name:</p>
              <p className="text-gray-600">
                {selectedSeller?.sellerName || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Email:</p>
              <p className="text-gray-600">{selectedSeller?.email || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Seller Type:</p>
              <p className="text-gray-600">{selectedSeller?.sellerType || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Category:</p>
              <p className="text-gray-600">{selectedSeller?.category || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Date of Birth:</p>
              <p className="text-gray-600">
                {selectedSeller?.dateOfBirth || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Nationality:</p>
              <p className="text-gray-600">{selectedSeller?.nationality || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Street Address:</p>
              <p className="text-gray-600">{selectedSeller?.streetAddress || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">City:</p>
              <p className="text-gray-600">{selectedSeller?.city || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Country:</p>
              <p className="text-gray-600">{selectedSeller?.country || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Zip Code:</p>
              <p className="text-gray-600">{selectedSeller?.zipCode || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Time & Date:</p>
              <p className="text-gray-600">
                {selectedSeller?.date
                  ? moment(selectedSeller.date).format("DD MMM YY, h:mmA")
                  : "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Seller ID:</p>
              <p className="text-gray-600">{selectedSeller?.sellerId || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">ID Front:</p>
              <img
                src={
                  selectedSeller?.idFront?.url || "https://via.placeholder.com/150"
                }
                alt="ID Front"
                className="w-16 h-10 rounded object-cover border"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">ID Back:</p>
              <img
                src={
                  selectedSeller?.idBack?.url || "https://via.placeholder.com/150"
                }
                alt="ID Back"
                className="w-16 h-10 rounded object-cover border"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Selfie with ID:</p>
              <img
                src={
                  selectedSeller?.selfieWithId?.url || "https://via.placeholder.com/150"
                }
                alt="Selfie with ID"
                className="w-16 h-10 rounded object-cover border"
              />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AllSellers;
