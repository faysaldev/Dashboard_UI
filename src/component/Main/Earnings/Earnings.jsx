import { useState } from "react";
import {
  Button,
  ConfigProvider,
  Modal,
  Table,
} from "antd";
import moment from "moment";
import { IoMdEye } from "react-icons/io";
import { BiFilterAlt } from "react-icons/bi";

const MyEarnings = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedEarning, setSelectedEarning] = useState(null);

  const showModal = (record) => {
    setSelectedEarning(record);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedEarning(null);
  };

  // Sample Data
  const data = [
    {
      id: 1,
      sellerName: "Afsa Seller Ltd.",
      transactionId: "5234678",
      price: 50,
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      date: "2024-10-11T19:10:00",
    },
    {
      id: 2,
      sellerName: "Urban Seller",
      transactionId: "5234530",
      price: 50,
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      date: "2024-10-11T19:10:00",
    },
    {
      id: 3,
      sellerName: "Premium Seller",
      transactionId: "5234578",
      price: 50,
      image: "https://randomuser.me/api/portraits/men/3.jpg",
      date: "2024-10-11T19:10:00",
    },
    ...Array.from({ length: 11 }).map((_, i) => ({
      id: i + 4,
      sellerName: "Afsa Seller Ltd.",
      transactionId: "5234678",
      price: 50,
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      date: "2024-10-11T19:10:00",
    })),
  ];

  const columns = [
    {
      title: "#SL",
      dataIndex: "si",
      key: "si",
      width: 70,
      render: (_, __, index) => (
        <span className="text-gray-600 font-medium">
          {String(index + 1).padStart(2, '0')}
        </span>
      ),
    },
    {
      title: "Seller Name",
      dataIndex: "sellerName",
      key: "sellerName",
      render: (text, record) => (
        <div className="flex items-center gap-3">
          <img
            src={record.image}
            alt="seller"
            className="w-9 h-9 rounded-full object-cover"
          />
          <span className="font-medium text-gray-800">{text}</span>
        </div>
      ),
    },
    {
      title: "Transaction Id",
      dataIndex: "transactionId",
      key: "transactionId",
      render: (text) => (
        <span className="text-gray-700">{text}</span>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => (
        <span className="text-gray-800 font-medium">${price}</span>
      ),
    },
    {
      title: "Time & Date",
      dataIndex: "date",
      key: "date",
      render: (text) => (
        <span className="text-gray-600">
          {moment(text).format("D MMM YY, h:mmA")}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "action",
      width: 90,
      align: "center",
      render: (_, record) => (
        <IoMdEye
          onClick={() => showModal(record)}
          className="text-gray-800 hover:text-blue-600 cursor-pointer text-xl mx-auto"
        />
      ),
    },
  ];

  return (
    <div className="w-full py-6 px-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          My Earnings
        </h1>
        <Button
          icon={<BiFilterAlt className="text-lg" />}
          type="default"
          className="rounded-lg font-medium"
          style={{
            width: 140,
            height: 42,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Filter : Month
        </Button>
      </div>

      {/* Main Table */}
      <ConfigProvider
        theme={{
          components: {
            Table: {
              headerBg: "#1a1f2e",
              headerColor: "#ffffff",
              borderColor: "#e5e7eb",
              rowHoverBg: "#f9fafb",
            },
          },
        }}
      >
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: false,
            position: ["bottomRight"],
          }}
          scroll={{ x: 900 }}
          className="bg-white rounded-xl shadow-sm"
          style={{
            borderRadius: "12px",
            overflow: "hidden",
          }}
        />
      </ConfigProvider>

      {/* Modal */}
      <Modal
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        centered
        width={600}
        className="rounded-xl"
      >
        <div className="text-black p-4">
          <h1 className="text-2xl font-semibold mb-6 text-gray-900">
            Transaction Details
          </h1>
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <img
              src={selectedEarning?.image || ""}
              alt="seller"
              className="w-20 h-20 rounded-lg object-cover border-2 border-gray-200"
            />
            <div>
              <p className="font-semibold text-lg text-gray-900">
                {selectedEarning?.sellerName}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Transaction ID: {selectedEarning?.transactionId}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <p className="text-gray-600 font-medium">Amount:</p>
              <p className="text-gray-900 font-semibold text-lg">
                ${selectedEarning?.price}
              </p>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <p className="text-gray-600 font-medium">Transaction ID:</p>
              <p className="text-gray-900">
                {selectedEarning?.transactionId}
              </p>
            </div>
            <div className="flex justify-between items-center py-3">
              <p className="text-gray-600 font-medium">Date & Time:</p>
              <p className="text-gray-900">
                {selectedEarning?.date
                  ? moment(selectedEarning.date).format("DD MMM YY, h:mm A")
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyEarnings;
