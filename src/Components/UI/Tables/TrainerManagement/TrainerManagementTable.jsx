/* eslint-disable no-unused-vars */
import { Button, Space, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import MyTable from "../../../../utils/MyTable";

const TrainerManagementTable = ({
  loading,
  trainerData,
  showViewListModal,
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
      title: "Assigned Gym",
      dataIndex: ["branch", "branch_name"],
      key: "assignedGym",
      // filters: showFilters
      //   ? [
      //       { text: "Gym A", value: "gymA" },
      //       { text: "Gym B", value: "gymB" },
      //     ]
      //   : null,
      // filterMultiple: false,
      align: "center",
    },
    {
      title: "Total Trainees",
      dataIndex: "assignedTraineeCount",
      key: "assignedTraineeCount",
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
      align: "center",
    },
    {
      title: "Trainee List",
      key: "traineeList",
      render: (_, record) => (
        <Tooltip placement="right" title="View Details">
          <Button
            onClick={() => showViewListModal(record)}
            type="primary"
            className="!bg-secondary-color !text-primary-color"
          >
            View List
          </Button>
        </Tooltip>
      ),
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
      data={trainerData}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
      keyValue="_id"
    />
  );
};

export default TrainerManagementTable;
