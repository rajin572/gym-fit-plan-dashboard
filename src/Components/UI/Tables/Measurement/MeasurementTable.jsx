import { Tooltip } from "antd";
import MyTable from "../../../../utils/MyTable";
import { MdDelete, MdEdit } from "react-icons/md";

const GymMeasurementTable = ({
  loading,
  mesurementData,
  showDeleteModal,
  showEditModal,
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
      title: "Name",
      dataIndex: "name",
      key: "name",
      align: "center",
    },
    {
      title: "Unit",
      dataIndex: "unit",
      key: "unit",
      align: "center",
    },
    {
      title: "Default Value",
      dataIndex: "defaultValue",
      key: "defaultValue",
      align: "center",
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-5 items-center justify-center">
          <Tooltip placement="right" title="Unblock Gym">
            <MdEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color"
            />
          </Tooltip>

          <Tooltip placement="right" title="Block Gym">
            <MdDelete
              onClick={() => showDeleteModal(record)}
              className="text-2xl cursor-pointer text-[#E53935]"
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <MyTable
      columns={columns}
      data={mesurementData}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
      keyValue="_id"
    />
  );
};

export default GymMeasurementTable;
