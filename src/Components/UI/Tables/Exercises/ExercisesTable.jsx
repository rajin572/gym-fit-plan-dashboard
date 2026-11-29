import { Space, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import MyTable from "../../../../utils/MyTable";
import { getImageUrl } from "../../../../helpers/config/envConfig";
import { MdDelete, MdEdit } from "react-icons/md";

const ExercisesTable = ({
  loading,
  data,
  showEditModal,
  showViewModal,
  showDeleteModal,
  setPage,
  total,
  limit,
  page,
}) => {
  const imageApiUrl = getImageUrl();
  const columns = [
    {
      title: "UID",
      dataIndex: "_id",
      key: "_id",
      render: (_, __, index) => index + 1,
      align: "center",
    },
    {
      title: "Exercises Name",
      dataIndex: "name",
      key: "name",

      render: (text, record) => (
        <div className="flex items-center gap-1">
          <img
            src={imageApiUrl + record?.exerciseImage}
            alt={text}
            className="w-10 h-10 rounded"
          />
          <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Equipment",
      dataIndex: ["equipment", "equipmentName"],
      key: "equipmentName",

      render: (text, record) => (
        <div className="flex items-center gap-1">
          <img
            src={imageApiUrl + record?.equipment?.image}
            alt={text}
            className="w-10 h-10 rounded"
          />
          <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Instructions",
      dataIndex: "instructions",
      key: "instructions",
      width: 400,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 400,
    },
    {
      title: "Muscle Group",
      dataIndex: "muscleGroup",
      key: "muscleGroup",
      render: (text, record) => (
        <div className="flex flex-wrap items-center gap-1">
          {record?.muscleGroup?.map((muscle, index) => (
            <p
              className="bg-secondary-color/40 p-1 text-sm rounded"
              key={index}
            >
              {muscle?.mgName}
            </p>
          ))}
        </div>
      ),
      width: 300,
      align: "center",
    },
    {
      title: "Workout Type",
      dataIndex: "workoutType",
      key: "workoutType",
      render: (text, record) => (
        <div className="flex flex-wrap items-center gap-1">
          {record?.workoutType?.map((workout, index) => (
            <p
              className="bg-secondary-color/40 p-1 text-sm rounded"
              key={index}
            >
              {workout?.name}
            </p>
          ))}
        </div>
      ),
      width: 300,
      align: "center",
    },
    {
      title: "Measurement",
      dataIndex: "measurement",
      key: "measurement",
      render: (text, record) => (
        <div className="flex flex-col items-start justify-start gap-1">
          {record?.measurement?.map((measurement, index) => (
            <p className=" p-1 rounded" key={index}>
              {measurement?.name}: {measurement?.value}
            </p>
          ))}
        </div>
      ),
      width: 300,
      align: "center",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle" className="flex justify-center gap-10">
          <Tooltip placement="right" title="Edit">
            <MdEdit
              onClick={() => showEditModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          <Tooltip placement="right" title="View Details">
            <GoEye
              onClick={() => showViewModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
          <Tooltip placement="right" title="Delete">
            <MdDelete
              onClick={() => showDeleteModal(record)}
              className="text-2xl cursor-pointer text-secondary-color mx-auto"
            />
          </Tooltip>
        </Space>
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
      keyValue={"_id"}
    />
  );
};

export default ExercisesTable;
