import { useState } from "react";
import { Button } from "antd";
import { FaPlus } from "react-icons/fa6";
import SearchInput from "../../utils/SearchInput";
import ExercisesAddModal from "../../Components/UI/Modal/Exercises/ExercisesAddModal";
import ExercisesTable from "../../Components/UI/Tables/Exercises/ExercisesTable";
import ExercisesViewModal from "../../Components/UI/Modal/Exercises/ExercisesViewModal";
import ExercisesDeleteModal from "../../Components/UI/Modal/Exercises/ExercisesDeleteModal";
import { useGetAllExerciseQuery } from "../../redux/features/GymExercise/GymExerciseApi";
import ExercisesEditModal from "../../Components/UI/Modal/Exercises/ExerciseEditModal";

const Exercises = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllExerciseQuery({
    page,
    limit,
    search: searchText,
  });

  const exercise = data?.data?.exercises;
  const totalExercise = data?.data?.pagination?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (record) => {
    setCurrentRecord(record);
    setIsEditModalVisible(true);
  };

  const handleEditModalCancel = () => {
    setIsEditModalVisible(false);
    setCurrentRecord(null);
  };
  const handleAddModalCancel = () => {
    setIsAddModalVisible(false);
  };
  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const handleViewCancel = () => {
    setIsViewModalVisible(false);
    setCurrentRecord(null);
  };

  const showDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsDeleteModalVisible(true);
    setIsViewModalVisible(false);
  };

  const handleDeleteCancel = () => {
    setIsDeleteModalVisible(false);
    setCurrentRecord(null);
  };

  return (
    <div className="mt-10">
      <div className="flex justify-end">
        <Button
          onClick={showAddModal}
          className="!bg-secondary-color !text-primary-color !border-none flex items-center py-5"
        >
          <FaPlus className="mr-2" />
          <span>Add Exercises</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Exercises
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
        {isAddModalVisible && (
          <ExercisesAddModal
            isAddModalVisible={isAddModalVisible}
            handleAddModalCancel={handleAddModalCancel}
          />
        )}
        <ExercisesTable
          loading={isFetching}
          data={exercise}
          showEditModal={showEditModal}
          showViewModal={showViewModal}
          showDeleteModal={showDeleteModal}
          setPage={setPage}
          total={totalExercise}
          limit={limit}
          page={page}
        />
        <ExercisesViewModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
          showDeleteModal={showDeleteModal}
        />
        <ExercisesEditModal
          isEditModalVisible={isEditModalVisible}
          handleEditModalCancel={handleEditModalCancel}
          currentRecord={currentRecord}
        />
        <ExercisesDeleteModal
          isDeleteModalVisible={isDeleteModalVisible}
          handleDeleteCancel={handleDeleteCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default Exercises;
