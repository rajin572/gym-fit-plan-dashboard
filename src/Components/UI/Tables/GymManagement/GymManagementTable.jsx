import { Button, Tooltip } from "antd";
import { FaEdit } from "react-icons/fa";
import MyTable from "../../../../utils/MyTable";
import { MdBlock } from "react-icons/md";
import { CgUnblock } from "react-icons/cg";

const GymManagementTable = ({
  loading,
  gymAllData,
  showViewListModal,
  showViewModal,
  showDeleteModal,
  showUnblockModal,
  setPage,
  total,
  limit,
  page,
}) => {
  const columns = [
    {
      title: "#UID",
      dataIndex: "_id",
      key: "_id",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: "Gym Name",
      dataIndex: "gym_name",
      key: "gym_name",
      align: "center",
    },
    {
      title: "Location",
      dataIndex: "gym_location",
      key: "gym_location",
      align: "center",
    },
    {
      title: "Manager Name",
      dataIndex: "managerName",
      key: "managerName",
      align: "center",
    },
    {
      title: "Manager Email",
      dataIndex: "managerEmail",
      key: "managerEmail",
      align: "center",
    },
    {
      title: "Manager Phone",
      dataIndex: "managerPhoneNumber",
      key: "managerPhoneNumber",
      align: "center",
    },
    {
      title: "Details",
      dataIndex: "details",
      key: "details",
      align: "center",
    },
    {
      title: "Location",
      dataIndex: "gym_location",
      key: "gym_location",
      align: "center",
    },
    {
      title: "Location",
      dataIndex: "gym_location",
      key: "gym_location",
      align: "center",
    },
    {
      title: "Branches",
      dataIndex: "totalBranches",
      key: "totalBranches",
      align: "center",
    },
    {
      title: "Total Trainers",
      dataIndex: "totalTrainer",
      key: "totalTrainer",
      align: "center",
    },
    {
      title: "Total Trainee",
      dataIndex: "totalTrainee",
      key: "totalTrainee",
      align: "center",
    },
    {
      title: "Total Equipment’s",
      dataIndex: "totalEquipment",
      key: "totalEquipment",
      align: "center",
    },
    {
      title: "Total Station",
      dataIndex: "totalStataion",
      key: "totalStataion",
      align: "center",
    },
    {
      title: "Status",
      dataIndex: "isBanned",
      key: "isBanned",
      render: (status) => (status ? "Banned" : "Active"),
      // filters: [
      //   { text: "Active", value: "active" },
      //   { text: "Inactive", value: "inactive" },
      // ],
      // filterMultiple: false,
      align: "center",
    },
    {
      title: "Branch List",
      key: "branchList",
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
        <div className="flex gap-2 items-center">
          <Tooltip placement="right" title="Edit Gym">
            <FaEdit
              onClick={() => showViewModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          {record?.isBanned ? (
            <Tooltip placement="right" title="Unblock Gym">
              <CgUnblock
                onClick={() => showUnblockModal(record)}
                className="text-2xl cursor-pointer text-green-500 mx-auto"
              />
            </Tooltip>
          ) : (
            <Tooltip placement="right" title="Block Gym">
              <MdBlock
                onClick={() => showDeleteModal(record)}
                className="text-2xl cursor-pointer text-[#E53935] mx-auto"
              />
            </Tooltip>
          )}
        </div>
      ),
      align: "center",
    },
  ];

  // eslint-disable-next-line no-unused-vars
  // const handleTableChange = (pagination, filters, sorter) => {
  //   if (filters?.status) {
  //     console.log(filters?.status);
  //     // dispatch(setRole(filters?.role[0] || ""));
  //   } else {
  //     // dispatch(setRole(""));
  //   }
  //   if (filters?.assignedGym) {
  //     console.log(filters?.assignedGym);
  //     // dispatch(setRole(filters?.role[0] || ""));
  //   } else {
  //     // dispatch(setRole(""));
  //   }
  //   // if (filters?.adminVerified) {
  //   //   if (filters?.adminVerified[0] === "verified") {
  //   //     dispatch(setStatus(true));
  //   //   } else {
  //   //     dispatch(setStatus(false));
  //   //   }
  //   // } else {
  //   //   dispatch(setStatus(""));
  //   // }
  //   // if (filters?.isSubcription) {
  //   //   if (filters?.isSubcription[0] === "premium") {
  //   //     dispatch(setIsSubcription(true));
  //   //   } else {
  //   //     dispatch(setIsSubcription(false));
  //   //   }
  //   // } else {
  //   //   dispatch(setIsSubcription(""));
  //   // }
  // };
  return (
    <MyTable
      columns={columns}
      data={gymAllData}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
      // onChange={handleTableChange}
      keyValue="_id"
    />
  );
};

export default GymManagementTable;
