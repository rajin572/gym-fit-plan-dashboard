import { useState } from "react";
import { Button } from "antd";
import { GoPlus } from "react-icons/go";
import Accordion from "../../../Components/UI/Accordion";
import AddFAQ from "../../../Components/Dashboard/FAQ/AddFaq";
import DeleteFAQModal from "../../../Components/Dashboard/FAQ/DeleteFaq";
import { useGetAllFaqQuery } from "../../../redux/features/faq/faqApi";
import Loading from "../../../Components/UI/Loading";

const FAQSection = () => {
  const { data, isFetching } = useGetAllFaqQuery();

  const faqData = data?.data?.attributes;

  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [isFaqDeleteModalOpen, setIsFaqDeleteModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const showFaqModal = () => {
    setIsFaqModalOpen(true);
  };

  const showFaqDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsFaqDeleteModalOpen(true);
  };

  const handleCancelFaqDeleteModal = () => {
    setIsFaqDeleteModalOpen(false);
    setCurrentRecord(null);
  };

  if (isFetching) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Loading />
      </div>
    );
  }
  return (
    <div className="min-h-[88vh] bg-primary-color  py-4 px-4 rounded-lg">
      <div>
        <div className="w-full sm:w-[90%] mt-10 mx-auto">
          <div className="flex flex-col sm:flex-row justify-center gap-5 sm:justify-between items-center mb-20">
            <h1 className="text-3xl lg:text-4xl text-base-color font-semibold">
              FAQ
            </h1>
            <Button
              type="primary"
              onClick={showFaqModal}
              className="flex items-center gap-1 sm:gap-3 !bg-secondary-color !text-primary-color h-10 font-semibold border-none"
            >
              <GoPlus className="text-xl text-primary-color" />
              <p className="text-xs sm:text-lg py-3">Add FAQ</p>
            </Button>
          </div>

          <div>
            {faqData?.map((item, index) => (
              <Accordion
                key={index}
                item={item}
                className=""
                showFaqDeleteModal={showFaqDeleteModal}
              />
            ))}
          </div>
        </div>
      </div>
      {isFaqModalOpen && (
        <AddFAQ
          isFaqModalOpen={isFaqModalOpen}
          setIsFaqModalOpen={setIsFaqModalOpen}
        />
      )}

      {isFaqDeleteModalOpen && (
        <DeleteFAQModal
          isFaqDeleteModalOpen={isFaqDeleteModalOpen}
          handleCancelFaqDeleteModal={handleCancelFaqDeleteModal}
          currentRecord={currentRecord}
        />
      )}
    </div>
  );
};

export default FAQSection;
