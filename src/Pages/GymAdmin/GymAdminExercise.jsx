import { useState } from "react";
import SearchInput from "../../utils/SearchInput";
import GymAdminExerciseTable from "../../Components/UI/Tables/GymAdminExercise/GymAdminExerciseTable";
import GymAdminExerciseViewModal from "../../Components/UI/Modal/GymAdminExercise/ViewGymAdminExerciseModal";
import GymAdminExerciseDeleteModal from "../../Components/UI/Modal/GymAdminExercise/DeleteGymAdminExerciseModal";
import { useBranchAllExerciseQuery } from "../../redux/features/GymExercise/GymExerciseApi";

const GymAdminExercise = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useBranchAllExerciseQuery({
    page,
    limit,
    search: searchText,
  });

  const exerciseData = data?.data?.attributes?.exercises;
  const totalExercises = data?.data?.attributes?.pagination?.totalResults;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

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

        <GymAdminExerciseTable
          loading={isFetching}
          data={exerciseData}
          showViewModal={showViewModal}
          setPage={setPage}
          total={totalExercises}
          limit={limit}
          page={page}
        />
        <GymAdminExerciseViewModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
          showDeleteModal={showDeleteModal}
        />
        <GymAdminExerciseDeleteModal
          isDeleteModalVisible={isDeleteModalVisible}
          handleDeleteCancel={handleDeleteCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default GymAdminExercise;
