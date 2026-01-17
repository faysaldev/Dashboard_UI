import { useState } from "react";
import { Button, ConfigProvider, Modal, Table, Input } from "antd";
import moment from "moment";
import { IoMdEye } from "react-icons/io";
import { SearchOutlined } from "@ant-design/icons";
import { BiFilterAlt } from "react-icons/bi";

const AllBuyers = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const showModal = (record) => {
    setSelectedBuyer(record);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedBuyer(null);
  };

  // Sample Buyer Data
  const data = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    buyerName: "Afzana Hamid Khan",
    email: "afsanahamani@gmail.com",
    dateOfBirth: "1990-05-15",
    image: { url: "https://randomuser.me/api/portraits/men/1.jpg" },
    date: "2024-10-11T21:09:00",
    phone: "+1 (555) 123-4567",
    address: "Canada, US",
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
      title: "Buyer Name",
      dataIndex: "buyerName",
      key: "buyerName",
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={record.image.url}
            alt="buyer"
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
      title: "Date of Birth",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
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
    item.buyerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full mt-5">
      {/* Header with Search, Filter & Add Button */}
      <div className="md:flex items-center justify-between mb-5">
        <h1 className="text-xl font-semibold text-gray-800">All Buyers</h1>
        <div className="md:flex space-y-5 md:space-y-0 md:space-x-3">
          <Input
            placeholder="search buyer name"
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
        width={600}
      >
        <div className="text-black">
          <h1 className="-mt-3 text-2xl font-semibold mb-4">Buyer Details</h1>

          <div className="space-y-3">
            <div className="flex justify-between">
              <p className="font-medium">Image:</p>
              <img
                src={
                  selectedBuyer?.image?.url || "https://via.placeholder.com/50"
                }
                alt="Buyer"
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Buyer Name:</p>
              <p className="text-gray-600">
                {selectedBuyer?.buyerName || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Email:</p>
              <p className="text-gray-600">{selectedBuyer?.email || "N/A"}</p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Date of Birth:</p>
              <p className="text-gray-600">
                {selectedBuyer?.dateOfBirth || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Time & Date:</p>
              <p className="text-gray-600">
                {selectedBuyer?.date
                  ? moment(selectedBuyer.date).format("DD MMM YY, h:mmA")
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AllBuyers;
