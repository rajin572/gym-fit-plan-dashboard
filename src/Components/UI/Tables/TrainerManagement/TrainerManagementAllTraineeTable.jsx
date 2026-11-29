import { formatDate } from "../../../../utils/dateFormet";
import MyTable from "../../../../utils/MyTable";

const TrainerManagementAllTraineeTable = ({
  loading,
  traineeData,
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
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Assigned Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => <span>{formatDate(text)}</span>,
      align: "center",
    },
  ];

  // eslint-disable-next-line no-unused-vars

  return (
    <MyTable
      columns={columns}
      data={traineeData}
      setPage={setPage}
      loading={loading}
      total={total}
      limit={limit}
      page={page}
      keyValue="_id"
    />
  );
};

export default TrainerManagementAllTraineeTable;
