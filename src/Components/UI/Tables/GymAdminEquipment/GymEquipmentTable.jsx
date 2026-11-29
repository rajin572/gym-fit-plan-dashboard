import MyTable from "../../../../utils/MyTable";

const GymEquipmentTable = ({
  loading,
  data,

  setPage,
  total,
  limit,
  page,
}) => {
  const columns = [
    {
      title: "Station  Number",
      dataIndex: "stationNumber",
      key: "stationNumber",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: " Station Name",
      dataIndex: "stationName",
      key: "stationName",
    },
    {
      title: " Description",
      dataIndex: "description",
      key: "equipmentName",
    },
    {
      title: "Exercise",
      dataIndex: ["exercise", "name"],
      key: "equipmentName",
      width: 400,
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
      keyValue="stationNumber"
    />
  );
};

export default GymEquipmentTable;
