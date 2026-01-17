import { useState } from "react";
import { ConfigProvider, Modal, Space, Table } from "antd";
import moment from "moment";
import { IoMdInformationCircleOutline } from "react-icons/io";

const RecentRequests = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const showModal = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedTransaction(null);
  };

  const handleAccept = (transaction) => {
    console.log("Accepting transaction:", transaction);
    // Add your accept logic here
    // For example, you could make an API call to accept the request
    // and then potentially remove it from the table or update its status
    setIsModalVisible(false);
    setSelectedTransaction(null);
  };

  const handleDecline = (transaction) => {
    console.log("Declining transaction:", transaction);
    // Add your decline logic here
    // For example, you could make an API call to decline the request
    // and then potentially remove it from the table or update its status
    setIsModalVisible(false);
    setSelectedTransaction(null);
  };

  const data = [
    {
      id: 1,
      accountID: 2010,
      image: { url: "https://randomuser.me/api/portraits/men/1.jpg" },
      transactionId: "TRX001",
      firstName: "John",
      lastName: "Doe",
      gender: "Male",
      email: "doe@example.com",
      phone: "123-456-7890",
      date: "2023-11-01",
      sellerName: "John Doe",
      sellerType: "Individual",
      category: "Electronics",
      dateOfBirth: "1990-05-15",
      nationality: "American",
      streetAddress: "123 Main St",
      city: "New York",
      country: "USA",
      zipCode: "10001",
      sellerId: "SELLER001",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 2,
      accountID: 2010,
      image: { url: "https://randomuser.me/api/portraits/women/1.jpg" },
      transactionId: "TRX002",
      firstName: "Jane",
      lastName: "Smith",
      gender: "Female",
      email: "jane@example.com",
      phone: "987-654-3210",
      date: "2023-10-25",
      sellerName: "Jane Smith",
      sellerType: "Business",
      category: "Fashion",
      dateOfBirth: "1985-08-22",
      nationality: "Canadian",
      streetAddress: "456 Oak Ave",
      city: "Toronto",
      country: "Canada",
      zipCode: "M4B 1B3",
      sellerId: "SELLER002",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 3,
      accountID: 2020,
      image: { url: "https://randomuser.me/api/portraits/men/2.jpg" },
      transactionId: "TRX003",
      firstName: "Mike",
      lastName: "Brown",
      gender: "Male",
      email: "mike@example.com",
      phone: "555-123-4567",
      date: "2023-10-20",
      sellerName: "Mike Brown",
      sellerType: "Individual",
      category: "Home & Garden",
      dateOfBirth: "1992-03-10",
      nationality: "British",
      streetAddress: "789 Pine Rd",
      city: "London",
      country: "UK",
      zipCode: "SW1A 1AA",
      sellerId: "SELLER003",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 4,
      accountID: 2021,
      image: { url: "https://randomuser.me/api/portraits/women/2.jpg" },
      transactionId: "TRX004",
      firstName: "Emily",
      lastName: "Davis",
      gender: "Female",
      email: "emily@example.com",
      phone: "444-555-6666",
      date: "2023-11-05",
      sellerName: "Emily Davis",
      sellerType: "Business",
      category: "Beauty",
      dateOfBirth: "1988-12-03",
      nationality: "Australian",
      streetAddress: "321 Elm St",
      city: "Sydney",
      country: "Australia",
      zipCode: "2000",
      sellerId: "SELLER004",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 5,
      accountID: 2022,
      image: { url: "https://randomuser.me/api/portraits/men/3.jpg" },
      transactionId: "TRX005",
      firstName: "Chris",
      lastName: "Wilson",
      gender: "Male",
      email: "chris@example.com",
      phone: "111-222-3333",
      date: "2023-11-10",
      sellerName: "Chris Wilson",
      sellerType: "Individual",
      category: "Sports",
      dateOfBirth: "1995-07-18",
      nationality: "German",
      streetAddress: "654 Birch Ln",
      city: "Berlin",
      country: "Germany",
      zipCode: "10115",
      sellerId: "SELLER005",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 6,
      accountID: 2023,
      image: { url: "https://randomuser.me/api/portraits/women/3.jpg" },
      transactionId: "TRX006",
      firstName: "Sarah",
      lastName: "Johnson",
      gender: "Female",
      email: "sarah@example.com",
      phone: "222-333-4444",
      date: "2023-11-12",
      sellerName: "Sarah Johnson",
      sellerType: "Business",
      category: "Books",
      dateOfBirth: "1991-09-25",
      nationality: "French",
      streetAddress: "987 Cedar Blvd",
      city: "Paris",
      country: "France",
      zipCode: "75000",
      sellerId: "SELLER006",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 7,
      accountID: 2024,
      image: { url: "https://randomuser.me/api/portraits/men/4.jpg" },
      transactionId: "TRX007",
      firstName: "David",
      lastName: "Martinez",
      gender: "Male",
      email: "david@example.com",
      phone: "333-444-5555",
      date: "2023-11-15",
      sellerName: "David Martinez",
      sellerType: "Individual",
      category: "Toys",
      dateOfBirth: "1987-01-30",
      nationality: "Spanish",
      streetAddress: "147 Maple Dr",
      city: "Madrid",
      country: "Spain",
      zipCode: "28001",
      sellerId: "SELLER007",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 8,
      accountID: 2025,
      image: { url: "https://randomuser.me/api/portraits/women/4.jpg" },
      transactionId: "TRX008",
      firstName: "Lisa",
      lastName: "Anderson",
      gender: "Female",
      email: "lisa@example.com",
      phone: "444-555-6666",
      date: "2023-11-18",
      sellerName: "Lisa Anderson",
      sellerType: "Business",
      category: "Automotive",
      dateOfBirth: "1993-04-12",
      nationality: "Italian",
      streetAddress: "258 Spruce St",
      city: "Rome",
      country: "Italy",
      zipCode: "00100",
      sellerId: "SELLER008",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 9,
      accountID: 2026,
      image: { url: "https://randomuser.me/api/portraits/men/5.jpg" },
      transactionId: "TRX009",
      firstName: "Robert",
      lastName: "Taylor",
      gender: "Male",
      email: "robert@example.com",
      phone: "555-666-7777",
      date: "2023-11-20",
      sellerName: "Robert Taylor",
      sellerType: "Individual",
      category: "Health",
      dateOfBirth: "1989-11-07",
      nationality: "Japanese",
      streetAddress: "369 Willow Ave",
      city: "Tokyo",
      country: "Japan",
      zipCode: "100-0001",
      sellerId: "SELLER009",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
    {
      id: 10,
      accountID: 2027,
      image: { url: "https://randomuser.me/api/portraits/women/5.jpg" },
      transactionId: "TRX010",
      firstName: "Amanda",
      lastName: "Thomas",
      gender: "Female",
      email: "amanda@example.com",
      phone: "666-777-8888",
      date: "2023-11-22",
      sellerName: "Amanda Thomas",
      sellerType: "Business",
      category: "Food",
      dateOfBirth: "1994-06-14",
      nationality: "Brazilian",
      streetAddress: "741 Redwood St",
      city: "Sao Paulo",
      country: "Brazil",
      zipCode: "01001-000",
      sellerId: "SELLER010",
      idFront: { url: "https://via.placeholder.com/150" },
      idBack: { url: "https://via.placeholder.com/150" },
      selfieWithId: { url: "https://via.placeholder.com/150" },
    },
  ];

  const columns = [
    {
      title: "#SL",
      dataIndex: "si",
      key: "si",
      sorter: (a, b) => a.si - b.si, // Sorting by serial number (numeric)
    },
    {
      title: "Seller Name",
      dataIndex: "sellerName",
      key: "sellerName",
      sorter: (a, b) => a.sellerName?.localeCompare(b.sellerName),
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <img
            src={record.imageUrl}
            alt={record.sellerName}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span>{record.sellerName}</span>
        </div>
      ),
    },

    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a, b) => a.email?.localeCompare(b.email), // Sorting alphabetically
      render: (text) => text || "N/A", // Fallback for missing data
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      sorter: (a, b) => a.phone?.localeCompare(b.phone), // Sorting alphabetically
      render: (text) => text || "N/A", // Fallback for missing data
    },
    {
      title: "Date & Time",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => moment(a.date).unix() - moment(b.date).unix(), // Sorting by Unix timestamp
      render: (text) => (text ? moment(text).format("DD MMM YYYY") : "N/A"), // Fallback for missing date
      responsive: ["md"],
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <button
            onClick={() => showModal(record)}
            className="text-blue-500 hover:text-blue-700"
          >
            <IoMdInformationCircleOutline />
          </button>
        </Space>
      ),
      sorter: false, // Actions are not sortable
    },
  ];

  const dataSource = data?.map((user, index) => ({
    key: user.id,
    si: index + 1,
    firstName: user?.firstName,
    lastName: user?.lastName,
    accountID: user?.accountID,
    gender: user?.gender,
    email: user?.email,
    phone: user?.phone,
    imageUrl: user?.image?.url,
    date: user?.date,
    sellerName: user?.sellerName,
    sellerType: user?.sellerType,
    category: user?.category,
    dateOfBirth: user?.dateOfBirth,
    nationality: user?.nationality,
    streetAddress: user?.streetAddress,
    city: user?.city,
    country: user?.country,
    zipCode: user?.zipCode,
    sellerId: user?.sellerId,
    idFront: user?.idFront,
    idBack: user?.idBack,
    selfieWithId: user?.selfieWithId,
  }));

  return (
    <div className="w-full col-span-full md:col-span-6">
      <h2 className="font-semibold text-md lg:text-xl py-3">
        New Seller Request
      </h2>
      <ConfigProvider
        theme={{
          components: {
            Table: {
              headerBg: "#020E12",
              headerColor: "#FFF",
              headerBorderRadius: 5,
            },
          },
        }}
      >
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          scroll={{ x: 1100 }}
        />
      </ConfigProvider>

      <br />
      <br />

      {/* Modal */}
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
                  selectedTransaction?.image?.url ||
                  "https://via.placeholder.com/50"
                }
                alt="Seller"
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Seller Name:</p>
              <p className="text-gray-600">
                {selectedTransaction?.sellerName || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Email:</p>
              <p className="text-gray-600">
                {selectedTransaction?.email || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Seller Type:</p>
              <p className="text-gray-600">
                {selectedTransaction?.sellerType || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Category:</p>
              <p className="text-gray-600">
                {selectedTransaction?.category || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Date of Birth:</p>
              <p className="text-gray-600">
                {selectedTransaction?.dateOfBirth || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Nationality:</p>
              <p className="text-gray-600">
                {selectedTransaction?.nationality || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Street Address:</p>
              <p className="text-gray-600">
                {selectedTransaction?.streetAddress || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">City:</p>
              <p className="text-gray-600">
                {selectedTransaction?.city || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Country:</p>
              <p className="text-gray-600">
                {selectedTransaction?.country || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Zip Code:</p>
              <p className="text-gray-600">
                {selectedTransaction?.zipCode || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Time & Date:</p>
              <p className="text-gray-600">
                {selectedTransaction?.date
                  ? moment(selectedTransaction.date).format("DD MMM YY, h:mmA")
                  : "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Seller ID:</p>
              <p className="text-gray-600">
                {selectedTransaction?.sellerId || "N/A"}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="font-medium">ID Front:</p>
              <img
                src={
                  selectedTransaction?.idFront?.url ||
                  "https://via.placeholder.com/150"
                }
                alt="ID Front"
                className="w-16 h-10 rounded object-cover border"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">ID Back:</p>
              <img
                src={
                  selectedTransaction?.idBack?.url ||
                  "https://via.placeholder.com/150"
                }
                alt="ID Back"
                className="w-16 h-10 rounded object-cover border"
              />
            </div>
            <div className="flex justify-between">
              <p className="font-medium">Selfie with ID:</p>
              <img
                src={
                  selectedTransaction?.selfieWithId?.url ||
                  "https://via.placeholder.com/150"
                }
                alt="Selfie with ID"
                className="w-16 h-10 rounded object-cover border"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={() => handleAccept(selectedTransaction)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Accept
            </button>
            <button
              onClick={() => handleDecline(selectedTransaction)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Decline
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default RecentRequests;
