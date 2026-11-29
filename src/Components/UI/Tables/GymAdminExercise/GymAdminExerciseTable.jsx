import MyTable from "../../../../utils/MyTable";
import { AllImages } from "../../../../../public/images/AllImages";

const GymAdminExerciseTable = ({
  loading,
  data,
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
      render: (_, __, index) => (
        <p className="text-secondary-color">{index + 1}</p>
      ),
      align: "center",
    },
    {
      title: "Exercises Name",
      dataIndex: "exerciseName",
      key: "exerciseName",

      render: (text) => (
        <div className="flex items-center gap-1">
          <img
            src={AllImages.exercises}
            alt={text}
            className="w-10 h-10 rounded"
          />
          <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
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

export default GymAdminExerciseTable;
