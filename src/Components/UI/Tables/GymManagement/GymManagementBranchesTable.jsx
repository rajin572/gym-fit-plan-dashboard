import { Tooltip } from "antd";
import MyTable from "../../../../utils/MyTable";
import { FaEdit } from "react-icons/fa";

const GymManagementBranchesTable = ({
  showEditModal,
  loading,
  branches,
  setPage,
  total,
  limit,
  page,
}) => {
  const columns = [
    {
      title: "UID",
      dataIndex: "UID",
      key: "UID",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: "Branch Name",
      dataIndex: "branch_name",
      key: "branch_name",
      align: "center",
    },
    {
      title: "Branch Details",
      dataIndex: "branchDetails",
      key: "branchDetails",
      width: 300,
    },
    {
      title: "Location",
      dataIndex: "branch_location",
      key: "branch_location",
      align: "center",
    },
    {
      title: "Manager Name",
      dataIndex: "branchManagerName",
      key: "branchManagerName",
      align: "center",
    },
    {
      title: "Manager Email",
      dataIndex: "branchManagerEmail",
      key: "branchManagerEmail",
      align: "center",
    },
    {
      title: "Manager Phone",
      dataIndex: "branchManagerPhoneNumber",
      key: "branchManagerPhoneNumber",
      align: "center",
    },
    {
      title: "Total Equipment",
      dataIndex: "totalEquipment",
      key: "totalEquipment",
      align: "center",
    },
    {
      title: "Total Station",
      dataIndex: "totalStation",
      key: "totalStation",
      align: "center",
    },
    {
      title: "Total Trainee",
      dataIndex: "totalTrainee",
      key: "totalTrainee",
      align: "center",
    },
    {
      title: "Total Trainers",
      dataIndex: "totalTrainer",
      key: "totalTrainer",
      align: "center",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-2 items-center">
          <Tooltip placement="right" title="Edit Gym">
            <FaEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
        </div>
      ),
      align: "center",
    },
  ];

  // eslint-disable-next-line no-unused-vars

  return (
    <MyTable
      columns={columns}
      data={branches}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
    />
  );
};

export default GymManagementBranchesTable;
