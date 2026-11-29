import { Tooltip } from "antd";
import MyTable from "../../../../utils/MyTable";
import { getImageUrl } from "../../../../helpers/config/envConfig";
import { MdDelete, MdEdit } from "react-icons/md";

const MuscelGroupTable = ({
  loading,
  data,
  showDeleteModal,
  showEditModal,
  setPage,
  total,
  limit,
  page,
}) => {
  const imageApiUrl = getImageUrl();
  const columns = [
    {
      title: "#UID",
      dataIndex: "_id",
      key: "_id",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: " Image",
      dataIndex: "mgImage",
      key: "mgImage",
      render: (text) => (
        <img src={imageApiUrl + text} alt="" className="w-14 h-14 rounded " />
      ),
    },
    {
      title: " Name",
      dataIndex: "mgName",
      key: "mgName",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 400,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex items-center justify-center gap-5">
          <Tooltip placement="right" title="Edit">
            <MdEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color "
            />
          </Tooltip>
          <Tooltip placement="right" title="Delete">
            <MdDelete
              onClick={() => showDeleteModal(record)}
              className="text-2xl cursor-pointer text-secondary-color "
            />
          </Tooltip>
        </div>
      ),
      align: "center",
    },
  ];

  // eslint-disable-next-line no-unused-vars
  // const handleTableChange = (pagination, filters, sorter) => {
  //   if (filters?.muscleGroup) {
  //     console.log(filters?.muscleGroup);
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
      // onChange={handleTableChange}
    />
  );
};

export default MuscelGroupTable;
