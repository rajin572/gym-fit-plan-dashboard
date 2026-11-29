import { Button, Space, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import MyTable from "../../../../utils/MyTable";
import { MdBlock, MdEdit } from "react-icons/md";
import { CgUnblock } from "react-icons/cg";

const GymAdminTrainerTable = ({
  loading,
  trainerData,
  showViewListModal,
  showViewModal,
  showEditModal,
  showBlockModal,
  showUnBlockModal,
  setPage,
  total,
  limit,
  page,
}) => {
  const columns = [
    {
      title: "UID",
      dataIndex: "_id",
      key: "_id",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      align: "center",
    },
    {
      title: "Assigned Gym",
      dataIndex: "gymName",
      key: "gymName",
      align: "center",
    },
    {
      title: "Assigned Branch",
      dataIndex: "branchName",
      key: "branchName",
      align: "center",
    },
    {
      title: "Total Trainees",
      dataIndex: "traineeCount",
      key: "traineeCount",
      align: "center",
    },
    {
      title: "Status",
      dataIndex: "isBanned",
      key: "isBanned",
      render: (isActive) =>
        isActive === true ? (
          <span className="text-[#E53935]">Inactive</span>
        ) : (
          <span className="text-[#00C566]">Active</span>
        ),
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
        <Space size="middle">
          <Tooltip placement="right" title="View Details">
            <MdEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          <Tooltip placement="right" title="View Details">
            <GoEye
              onClick={() => showViewModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          {record?.isBanned ? (
            <Tooltip placement="right" title="Unblock Trainer">
              <CgUnblock
                onClick={() => showUnBlockModal(record)}
                className="text-2xl cursor-pointer text-green-500 mx-auto"
              />
            </Tooltip>
          ) : (
            <Tooltip placement="right" title="Block Trainer">
              <MdBlock
                onClick={() => showBlockModal(record)}
                className="text-2xl cursor-pointer text-[#E53935] mx-auto"
              />
            </Tooltip>
          )}
        </Space>
      ),
      align: "center",
    },
  ];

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

export default GymAdminTrainerTable;
