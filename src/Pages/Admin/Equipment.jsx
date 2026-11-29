import { useState } from "react";
import { Button } from "antd";
import { FaPlus } from "react-icons/fa6";
import SearchInput from "../../utils/SearchInput";
import EquipmentViewModal from "../../Components/UI/Modal/Equipment/EquipmentViewModal";
import EquipmentDeleteModal from "../../Components/UI/Modal/Equipment/EquipmentDeleteModal";
import AddEquipmentModal from "../../Components/UI/Modal/Equipment/EquipmentAddModal";
import EquipmentTable from "../../Components/UI/Tables/Equipment/EquipmentTable";
import { useGetAllEquipmentQuery } from "../../redux/features/gymEquipment/gymEquipmentApi";
import GymAdminEditEquipment from "../../Components/UI/Modal/Equipment/GymAdminEditEquipment";

const Equipment = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllEquipmentQuery({
    page,
    limit,
    search: searchText,
  });

  const equipment = data?.data?.attributes?.equipment;
  const totalEquipment = data?.data?.attributes?.pagination?.totalResults;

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

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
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
          <span>Add Equipment</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Equipment
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
        {isAddModalVisible && (
          <AddEquipmentModal
            isAddModalVisible={isAddModalVisible}
            handleAddModalCancel={handleAddModalCancel}
          />
        )}
        <GymAdminEditEquipment
          isEditModalVisible={isEditModalVisible}
          handleEditCancel={handleEditCancel}
          currentRecord={currentRecord}
        />
        <EquipmentTable
          loading={isFetching}
          data={equipment}
          showViewModal={showViewModal}
          showEditModal={showEditModal}
          showDeleteModal={showDeleteModal}
          setPage={setPage}
          total={totalEquipment}
          limit={limit}
          page={page}
        />
        <EquipmentViewModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
          showDeleteModal={showDeleteModal}
        />
        <EquipmentDeleteModal
          isDeleteModalVisible={isDeleteModalVisible}
          handleDeleteCancel={handleDeleteCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default Equipment;
