import { Space, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import MyTable from "../../../../utils/MyTable";
import { CgUnblock } from "react-icons/cg";
import { MdBlock, MdEdit } from "react-icons/md";

const GymAdminTraineeTable = ({
  loading,
  data,
  showViewModal,
  showEditModal,
  showBlockModal,
  showUnBlockModal,
  setPage,
  total,
  limit,
  page,
  // showFilters = true,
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
      title: "Workout Completed",
      dataIndex: "workoutCompleted",
      key: "workoutCompleted",
      align: "center",
    },
    {
      title: "Assigned Branch",
      dataIndex: "branchName",
      key: "branchName",
      align: "center",
    },
    // {
    //   title: "Total Trainees",
    //   dataIndex: "traineeCount",
    //   key: "traineeCount",
    //   align: "center",
    // },
    {
      title: "Status",
      dataIndex: "isBanned",
      key: "isBanned",
      // filters: showFilters
      //   ? [
      //       { text: "Active", value: "active" },
      //       { text: "Inactive", value: "inactive" },
      //     ]
      //   : null,
      render: (isBanned) =>
        isBanned ? (
          <span className="text-[#E53935]">Inactive</span>
        ) : (
          <span className="text-[#00C566]">Active</span>
        ),
      // filterMultiple: false,
      align: "center",
    },
    {
      title: "Assigned Trainer",
      dataIndex: "trainer",
      key: "trainer",
      align: "center",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Tooltip placement="right" title="View Details">
            <GoEye
              onClick={() => showViewModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          <Tooltip placement="right" title="View Details">
            <MdEdit
              onClick={() => showEditModal(record)}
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
      data={data}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
      keyValue={"_id"}
      // onChange={handleTableChange}
    />
  );
};

export default GymAdminTraineeTable;
