import { MdDelete } from "react-icons/md";
import { AllImages } from "../../../../public/images/AllImages";

const MuscleGroupCard = ({ data, showDeleteModal }) => {
  return (
    <div
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
      className="w-full max-w-full sm:max-w-[150px] md:max-w-[200px] lg:max-w-[250px] xl:max-w-[250px] flex flex-col justify-between  text-base-color rounded-xl"
    >
      <div className="relative">
        <div className="absolute top-2 right-2 flex justify-end items-center gap-3 mb-5">
          <div
            onClick={() => showDeleteModal(data)}
            className="p-1 bg-secondary-color rounded-full w-fit cursor-pointer"
          >
            <MdDelete className="text-red-500 size-5 " />
          </div>
        </div>
        <div>
          <img
            src={AllImages?.muscle}
            alt=""
            className="w-auto mx-auto h-auto object-cover my-1"
          />
          <h3 className="bg-secondary-color  text-primary-color p-2 sm:text-lg lg:text-xl text-center  font-bold rounded-br-xl rounded-bl-xl">
            {data}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default MuscleGroupCard;
