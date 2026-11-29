/* eslint-disable no-unused-vars */
import { Tooltip } from "antd";
import MyTable from "../../../../utils/MyTable";
import { MdDelete, MdEdit } from "react-icons/md";

const GymStationTable = ({
  loading,
  data,
  showDeleteModal,
  showEditModal,
  setPage,
  total,
  limit,
  page,
}) => {
  const columns = [
    {
      title: "Station Number",
      dataIndex: "stationNumber",
      key: "stationNumber",
      align: "center",
    },
    {
      title: "Station Name",
      dataIndex: "stationName",
      key: "stationName",
      align: "center",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 300,
    },
    {
      title: "Gym Name",
      dataIndex: ["gym", "gym_name"],
      key: "gym_name",
      align: "center",
    },
    {
      title: "Branch Name",
      dataIndex: ["branch", "branch_name"],
      key: "branch_name",
      align: "center",
    },
    {
      title: "Exercise",
      dataIndex: ["exercise", "name"],
      key: "name",
      align: "center",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-2 items-center">
          <Tooltip placement="right" title="View Gym Station">
            <MdEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          <Tooltip placement="right" title="View Gym Station">
            <MdDelete
              onClick={() => showDeleteModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
        </div>
      ),
      align: "center",
    },
  ];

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

export default GymStationTable;
