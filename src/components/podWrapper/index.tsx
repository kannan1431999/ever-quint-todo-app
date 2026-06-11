import { useDispatch, useSelector } from "react-redux";
import { setBoards } from "../../redux/boards/slice";
import { selectBoards } from "../../redux/boards/selector";
import styles from "./podWrapper.module.scss";
import Dropdown from "../../global/dropdown";
import CustomButton from "../../global/customButton";
import Modal from "../../global/modal";
import CreateTaskForm from "../createTaskForm";
import { useState } from "react";
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "../constant";
import SortDropdown from "../../global/sortDropdown";

const PodWrapper = ({ children }) => {
  const { searchText, statusValues, priorityValues, sortBy } =
    useSelector(selectBoards);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.pod_wrapper}>
      <div className={styles.header}>
        <div className={styles.filters}>
          <input
            className={styles.search}
            type="text"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => {
              dispatch(setBoards({ searchText: e.target.value }));
            }}
          />

          <Dropdown
            options={STATUS_OPTIONS}
            value={statusValues}
            placeholder="Filter by status"
            onChange={(value) => {
              console.log("Selected status values:", value);
              dispatch(setBoards({ statusValues: value }));
            }}
            isMulti={true}
          />

          <Dropdown
            options={PRIORITY_OPTIONS}
            value={priorityValues}
            placeholder="Filter by priority"
            onChange={(value) => {
              console.log("Selected status values:", value);
              dispatch(setBoards({ priorityValues: value }));
            }}
          />

          <SortDropdown
            value={sortBy}
            onChange={(value: string) => {
              dispatch(setBoards({ sortBy: value }));
            }}
            options={[
              {
                label: "Created Date",
                value: "createdAt",
              },
              {
                label: "Updated Date",
                value: "updatedAt",
              },
            ]}
          />
        </div>
        <div>
          <CustomButton
            variant="primary"
            size="md"
            onClick={() => {
              setIsModalOpen(true);
            }}
          >
            Add Task
          </CustomButton>
        </div>
      </div>
      <Modal
        isOpen={isModalOpen}
        title="Create Task"
        onClose={() => setIsModalOpen(false)}
      >
        <CreateTaskForm onClose={() => setIsModalOpen(false)} />
      </Modal>
      {children}
    </div>
  );
};

export default PodWrapper;
