import MyTable from "../../../../utils/MyTable";

const AdminRequestTable = ({ loading, data, setPage, total, limit, page }) => {
  const columns = [
    {
      title: "#UID",
      dataIndex: "_id",
      key: "_id",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: " Requested Item",
      dataIndex: "name",
      key: "name",
    },
    {
      title: " Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Requested Gym",
      dataIndex: ["gym", "gym_name"],
      key: "gym_name",
    },
    {
      title: "Requested Branch",
      dataIndex: ["branch", "branch_name"],
      key: "branch_name",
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

export default AdminRequestTable;
