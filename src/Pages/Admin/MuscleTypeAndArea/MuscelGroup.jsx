import { Button } from "antd";
import { useState } from "react";
import AddMuscelGroup from "../../../Components/UI/Modal/MuscelType/AddMuscelGroup";
import DeleteMuscelGroup from "../../../Components/UI/Modal/MuscelType/DeleteMuscelGroup";
import { FaPlus } from "react-icons/fa6";
import SearchInput from "../../../utils/SearchInput";
import MuscelGroupTable from "../../../Components/UI/Tables/MuscelGroup/MuscelGroupTable";
import { useGetAllMuscleGroupQuery } from "../../../redux/features/muscelGroup/muscelGroupApi";
import EditMuscelGroup from "../../../Components/UI/Modal/MuscelType/EditMuscelGroup";

const MuscelGroup = () => {
  //   const subscriptionData = subscription;
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllMuscleGroupQuery({
    page,
    limit,
    search: searchText,
  });

  const muscleGroup = data?.data?.attributes?.muscle_group;
  const totalMuscleGroup = data?.data?.attributes?.pagination?.totalResults;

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

  const handleCancelEditModal = () => {
    setIsEditModalOpen(false);
    setCurrentRecord(null);
  };

  const showDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsDeleteModalOpen(true);
  };

  const handleCancelDeleteModal = () => {
    setIsDeleteModalOpen(false);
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
          <span>Add Muscle Group</span>
        </Button>
      </div>
      <div className="py-10">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Muscle Groups
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
      </div>
      <MuscelGroupTable
        loading={isFetching}
        data={muscleGroup}
        showDeleteModal={showDeleteModal}
        showEditModal={showEditModal}
        setPage={setPage}
        total={totalMuscleGroup}
        limit={limit}
        page={page}
      />

      {isAddModalOpen && (
        <AddMuscelGroup
          isAddModalOpen={isAddModalOpen}
          setIsAddModalOpen={setIsAddModalOpen}
        />
      )}
      <EditMuscelGroup
        isEditModalOpen={isEditModalOpen}
        handleCancelEditModal={handleCancelEditModal}
        currentRecord={currentRecord}
      />

      {isDeleteModalOpen && (
        <DeleteMuscelGroup
          isDeleteModalOpen={isDeleteModalOpen}
          handleCancelDeleteModal={handleCancelDeleteModal}
          currentRecord={currentRecord}
        />
      )}
    </div>
  );
};

export default MuscelGroup;
