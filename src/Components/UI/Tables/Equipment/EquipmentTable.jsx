import { Tooltip } from "antd";
import MyTable from "../../../../utils/MyTable";
import { GoEye } from "react-icons/go";
import { MdDelete, MdEdit } from "react-icons/md";
import { getImageUrl } from "../../../../helpers/config/envConfig";

const EquipmentTable = ({
  loading,
  data,
  showViewModal,
  showEditModal,
  showDeleteModal,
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
      dataIndex: "image",
      key: "image",
      render: (text) => (
        <img src={imageApiUrl + text} alt="" className="w-14 h-14 rounded " />
      ),
    },
    {
      title: " Name",
      dataIndex: "equipmentName",
      key: "equipmentName",
    },
    {
      title: "Details",
      dataIndex: "description",
      key: "description",
      width: 400,
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-5 items-center justify-center">
          <Tooltip placement="right" title="Edit">
            <MdEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color"
            />
          </Tooltip>
          <Tooltip placement="right" title="View Details">
            <GoEye
              onClick={() => showViewModal(record)}
              className="text-2xl cursor-pointer text-secondary-color"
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

  return (
    <MyTable
      columns={columns}
      data={data}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
    />
  );
};

export default EquipmentTable;
