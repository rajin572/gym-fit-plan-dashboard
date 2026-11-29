/* eslint-disable no-unused-vars */
import { Space, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import MyTable from "../../../../utils/MyTable";

const TraineeTable = ({
  loading,
  traineeData,
  showViewModal,
  showResetModal,
  setPage,
  total,
  limit,
  page,
  showFilters = true,
}) => {
  const columns = [
    {
      title: "ID",
      dataIndex: "_id",
      key: "_id",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      align: "center",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      align: "center",
    },
    {
      title: "Assigned Gym",
      dataIndex: ["branch", "branch_name"],
      key: ["branch", "branch_name"],
      align: "center",
    },
    {
      title: "Workout Completed",
      dataIndex: "workoutCompleted",
      key: "workoutCompleted",
      align: "center",
    },
    {
      title: "Status",
      dataIndex: "isBanned",
      key: "isBanned",
      render: (status) => (status ? "Banned" : "Active"),
      // filters: showFilters
      //   ? [
      //       { text: "Active", value: "active" },
      //       { text: "Inactive", value: "inactive" },
      //     ]
      //   : null,
      // filterMultiple: false,
      // align: "center",
    },
    {
      title: "Assigned Trainer",
      dataIndex: "trainerName",
      key: "trainerName",
      align: "center",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Tooltip placement="right" title="View Details">
            <GoEye
              onClick={() => showViewModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          <Tooltip placement="right" title="View Details">
            <button
              onClick={() => showResetModal(record)}
              className="!bg-secondary-color !text-primary-color !text-sm !py-1 !px-2 rounded-md"
            >
              Reset Password
            </button>
          </Tooltip>
        </Space>
      ),
      align: "center",
    },
  ];
  // eslint-disable-next-line no-unused-vars

  return (
    <MyTable
      columns={columns}
      data={traineeData}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
      keyValue="_id"
    />
  );
};

export default TraineeTable;
