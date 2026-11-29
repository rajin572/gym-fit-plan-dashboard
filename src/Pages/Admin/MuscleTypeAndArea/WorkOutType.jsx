import { Button } from "antd";
import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import SearchInput from "../../../utils/SearchInput";
import WorkoutTypeTable from "../../../Components/UI/Tables/WorkoutType/WorkoutTypeTable";
import AddWorkoutType from "../../../Components/UI/Modal/WorkoutType/AddWorkoutType";
import DeleteWorkoutType from "../../../Components/UI/Modal/WorkoutType/DeleteWorkoutType";
import { useGetAllWorkoutTypeQuery } from "../../../redux/features/workoutType/workoutTypeApi";
import EditWorkoutType from "../../../Components/UI/Modal/WorkoutType/EditWorkoutType";

const WorkoutType = () => {
  //   const subscriptionData = subscription;
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllWorkoutTypeQuery({
    page,
    limit,
    search: searchText,
  });

  const wrokoutType = data?.data?.attributes?.results;
  const totalWrokoutType = data?.data?.attributes?.pagination?.totalResults;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [currentRecord, setCurrentRecord] = useState(null);

  const showAddModal = () => {
    setIsAddModalOpen(true);
  };

  const showEditModal = (record) => {
    setCurrentRecord(record);
    setIsEditModalOpen(true);
  };

  const showDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsDeleteModalOpen(true);
  };

  const handleCancelDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setCurrentRecord(null);
  };

  const handleCancelEditModal = () => {
    setIsEditModalOpen(false);
    setCurrentRecord(null);
  };

  return (
    <div className="mt-5 bg-primary-color rounded-xl pb-16 min-h-[88vh]">
      <div className="flex justify-end">
        <Button
          onClick={showAddModal}
          className="!bg-secondary-color !text-primary-color !border-none flex items-center py-5"
        >
          <FaPlus className="mr-2" />
          <span>Add Workout Type</span>
        </Button>
      </div>

      <div className=" flex items-center justify-between my-5">
        <p className="text-4xl mb-2 font-semibold text-base-color">
          Workout Type
        </p>

        <SearchInput
          placeholder="Search ..."
          search={searchText}
          setSearch={setSearchText}
          setPage={setPage}
        />
      </div>

      <WorkoutTypeTable
        loading={isFetching}
        data={wrokoutType}
        showDeleteModal={showDeleteModal}
        showEditModal={showEditModal}
        setPage={setPage}
        total={totalWrokoutType}
        limit={limit}
        page={page}
      />

      {isAddModalOpen && (
        <AddWorkoutType
          isAddModalOpen={isAddModalOpen}
          setIsAddModalOpen={setIsAddModalOpen}
        />
      )}
      {isEditModalOpen && (
        <EditWorkoutType
          isEditModalOpen={isEditModalOpen}
          handleCancelEditModal={handleCancelEditModal}
          currentRecord={currentRecord}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteWorkoutType
          isDeleteModalOpen={isDeleteModalOpen}
          handleCancelDeleteModal={handleCancelDeleteModal}
          currentRecord={currentRecord}
        />
      )}
    </div>
  );
};

export default WorkoutType;
