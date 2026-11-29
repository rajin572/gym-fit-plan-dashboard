import { useState } from "react";
import { Button } from "antd";
import { FaPlus } from "react-icons/fa6";
import GymMeasurementTable from "../../Components/UI/Tables/Measurement/MeasurementTable";
import DeleteMeasurement from "../../Components/UI/Modal/Measurement/DeleteMeasurement";
import EditMeasurement from "../../Components/UI/Modal/Measurement/EditMeasurement";
import AddMeasurement from "../../Components/UI/Modal/Measurement/AddMesurement";
import { useGetAllMeasurementQuery } from "../../redux/features/measurement/measurementAPi";

const Measurement = () => {
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isFetching } = useGetAllMeasurementQuery({
    page,
    limit,
  });

  const mesurementData = data?.data?.attributes?.data;
  const totalMesurementData = data?.data?.attributes?.pagination?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (record) => {
    setCurrentRecord(record);
    setIsEditModalVisible(true);
  };

  const showDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsDeleteModalVisible(true);
  };

  const handleCancel = () => {
    setIsAddModalVisible(false);
    setIsDeleteModalVisible(false);
    setCurrentRecord(null);
    setIsEditModalVisible(false);
  };

  return (
    <div className="mt-10">
      <div className="flex justify-end">
        <Button
          onClick={showAddModal}
          className="!bg-secondary-color !text-primary-color !border-none flex items-center py-5"
        >
          <FaPlus className="mr-2" />
          <span>Add Measurement Field</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Measurement
          </p>
        </div>
        {isAddModalVisible && (
          <AddMeasurement
            isAddModalVisible={isAddModalVisible}
            handleCancel={handleCancel}
          />
        )}
        <GymMeasurementTable
          loading={isFetching}
          mesurementData={mesurementData}
          showDeleteModal={showDeleteModal}
          showEditModal={showEditModal}
          setPage={setPage}
          total={totalMesurementData}
          limit={limit}
          page={page}
        />
        <EditMeasurement
          isEditModalVisible={isEditModalVisible}
          handleCancel={handleCancel}
          currentRecord={currentRecord}
        />
        <DeleteMeasurement
          isDeleteModalVisible={isDeleteModalVisible}
          handleCancel={handleCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default Measurement;
