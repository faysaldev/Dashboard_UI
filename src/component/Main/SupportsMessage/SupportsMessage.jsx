import { useState } from "react";
import { Button, ConfigProvider, Modal, Table } from "antd";
import moment from "moment";
import { IoMdEye } from "react-icons/io";
import { BiFilterAlt } from "react-icons/bi";

const SupportsMessage = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedSupportMessage, setSelectedSupportMessage] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");

  const showModal = (record) => {
    setSelectedSupportMessage(record);
    setIsModalVisible(true);
    setFeedbackText(record.feedback_message || ""); // Pre-populate with existing feedback
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedSupportMessage(null);
    setFeedbackText("");
  };

  const handleFeedbackSubmit = () => {
    // Update the feedback in the selected support message
    // In a real app, you would send this to your backend
    console.log("Submitting feedback:", feedbackText);

    // For now, we'll just log the feedback and close the modal
    // In a real application, you would update the data in your backend
    alert(`Feedback submitted successfully!\nFeedback: ${feedbackText}`);

    // Reset the feedback text
    setFeedbackText("");

    // Close the modal
    setIsModalVisible(false);
    setSelectedSupportMessage(null);
  };

  // Sample Support Message Data
  const data = [
    {
      id: 1,
      name: "Afsa Khan",
      email: "afsa@example.com",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      date: "2024-10-11T19:10:00",
      message: "I'm having trouble with my order and need assistance.",
      feedback_message: "Thank you for your response, it was very helpful.",
    },
    {
      id: 2,
      name: "Urban Smith",
      email: "urban@example.com",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      date: "2024-10-11T19:10:00",
      message: "My account is not working properly.",
      feedback_message: "Issue resolved after following your instructions.",
    },
    {
      id: 3,
      name: "Premium Johnson",
      email: "premium@example.com",
      image: "https://randomuser.me/api/portraits/men/3.jpg",
      date: "2024-10-11T19:10:00",
      message: "Can you help me with the payment process?",
      feedback_message: "Appreciate the quick response and solution.",
    },
    ...Array.from({ length: 11 }).map((_, i) => ({
      id: i + 4,
      name: "Sample User",
      email: "sample@example.com",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      date: "2024-10-11T19:10:00",
      message: "General support inquiry message.",
      feedback_message: "Feedback message for the support request.",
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
          {String(index + 1).padStart(2, "0")}
        </span>
      ),
    },
    {
      title: "User Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center gap-3">
          <img
            src={record.image}
            alt="user"
            className="w-9 h-9 rounded-full object-cover"
          />
          <span className="font-medium text-gray-800">{text}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (text) => <span className="text-gray-700">{text}</span>,
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
      render: (text) => (
        <span className="text-gray-800 font-medium">{text}</span>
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
          Support Messages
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
            Support Message Details
          </h1>
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <img
              src={selectedSupportMessage?.image || ""}
              alt="user"
              className="w-20 h-20 rounded-lg object-cover border-2 border-gray-200"
            />
            <div>
              <p className="font-semibold text-lg text-gray-900">
                {selectedSupportMessage?.name}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Email: {selectedSupportMessage?.email}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <p className="text-gray-600 font-medium">Message:</p>
              <p className="text-gray-900">{selectedSupportMessage?.message}</p>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <p className="text-gray-600 font-medium">Date & Time:</p>
              <p className="text-gray-900">
                {selectedSupportMessage?.date
                  ? moment(selectedSupportMessage.date).format(
                      "DD MMM YY, h:mm A"
                    )
                  : "N/A"}
              </p>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Feedback
            </h2>
            <div className="mt-6">
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Write your feedback here..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              />
              <div className="mt-3 flex justify-end">
                <button
                  onClick={handleFeedbackSubmit}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SupportsMessage;
