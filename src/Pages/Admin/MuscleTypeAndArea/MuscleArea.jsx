import { Button } from "antd";
import { useState } from "react";
import { TiEdit } from "react-icons/ti";

import MuscleGroupCard from "../../../Components/Dashboard/MuscleGroup/MuscleGroupCard";
import AddMuscelArea from "../../../Components/UI/Modal/MuscelArea/AddMuscelArea";
import DeleteMuscelArea from "../../../Components/UI/Modal/MuscelArea/DeleteMuscelArea";

const MuscleArea = () => {
  //   const subscriptionData = subscription;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [currentRecord, setCurrentRecord] = useState(null);

  const showAddModal = () => {
    setIsAddModalOpen(true);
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
      <div className=" flex items-center justify-between bg-gradient p-5 rounded-tl-xl rounded-tr-xl">
        <p className="text-4xl mb-2 font-semibold text-base-color">
          Muscle Areas
        </p>
      </div>
      <div className="py-10">
        <Button
          type="primary"
          onClick={showAddModal}
          className="flex items-center gap-1 sm:gap-3 !bg-secondary-color !text-primary-color  font-semibold border-none py-7 w-[95%] mx-auto rounded-lg "
        >
          <TiEdit className="text-lg sm:text-xl lg:text-2xl " />
          <p className="text-lg sm:text-xl lg:text-2xl ">Add Muscle Area</p>
        </Button>
      </div>
      <div className="w-[95%] mx-auto">
        <div className="flex flex-wrap flex-col md:flex-row justify-start items-center md:items-stretch  gap-5">
          {/* {organizersSubscriptionData[0]?.plans?.map((sub, index) => (
            <OrganizersSubscriptionCard
              key={index}
              sub={sub}
              showSubUpdateModal={showSubUpdateModal}
              showDeleteModal={showDeleteModal}
            />
          ))} */}
          <MuscleGroupCard
            showDeleteModal={showDeleteModal}
            data={"Upper Chest"}
          />
          <MuscleGroupCard
            showDeleteModal={showDeleteModal}
            data={"Lower Chest"}
          />
          <MuscleGroupCard showDeleteModal={showDeleteModal} data={"Triceps"} />
        </div>
      </div>

      {isAddModalOpen && (
        <AddMuscelArea
          isAddModalOpen={isAddModalOpen}
          setIsAddModalOpen={setIsAddModalOpen}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteMuscelArea
          isDeleteModalOpen={isDeleteModalOpen}
          handleCancelDeleteModal={handleCancelDeleteModal}
          currentRecord={currentRecord}
        />
      )}
    </div>
  );
};

export default MuscleArea;
