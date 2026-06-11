import { useFormik } from "formik";
import { taskValidationSchema } from "../../validations/taskForm";
import CustomTextInput from "../../global/customTextInput";
import CustomTextArea from "../../global/customTextArea";
import CustomSelect from "../../global/customSelect";
import CustomButton from "../../global/customButton";
import ChipInput from "../../global/chipInput";
import { selectBoards } from "../../redux/boards/selector";
import { useDispatch, useSelector } from "react-redux";
import { setBoards } from "../../redux/boards/slice";
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "../constant";
import Toast from "../../global/toast";
import { useState } from "react";

const CreateTaskForm = ({ onClose }: { onClose: () => void }) => {
  const { taskBoards } = useSelector(selectBoards);
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState<{
    status: string;
    message: string;
    isToast: boolean;
  }>({
    status: "",
    message: "",
    isToast: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const initialValues = {
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    assignee: "",
    tags: [],
  };

  const formik = useFormik({
    initialValues,
    validationSchema: taskValidationSchema,
    onSubmit: (values) => {
      setIsLoading(true);
      const newTask = {
        id: Math.floor(Math.random() * 1000000), // Simple ID generation
        title: values.title,
        description: values.description,
        status: values.status,
        priority: values.priority,
        assignee: values.assignee,
        tags: values.tags,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      dispatch(setBoards({ taskBoards: [...taskBoards, newTask] }));
      setShowToast({
        status: "success",
        message: "Task created successfully",
        isToast: true,
      });
      setTimeout(() => {
        setShowToast({
          status: "",
          message: "",
          isToast: false,
        });
        setIsLoading(false)
        onClose();
      }, 1000);
    },
  });
  return (
    <>
      {showToast.isToast && (
        <Toast message={showToast.message} type={showToast.status} />
      )}
      <form onSubmit={formik.handleSubmit}>
        <CustomTextInput
          label="Title"
          name="title"
          placeholder="Enter title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.title ? formik.errors.title : undefined}
          style={{ marginBottom: "0.5rem" }}
        />

        <CustomTextArea
          label="Description"
          name="description"
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.description ? formik.errors.description : undefined
          }
          style={{ marginBottom: "0.5rem" }}
        />

        <CustomTextInput
          label="Assignee"
          name="assignee"
          value={formik.values.assignee}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.assignee ? formik.errors.assignee : undefined}
          style={{ marginBottom: "0.5rem" }}
        />

        <CustomSelect
          label="Status"
          value={formik.values.status}
          options={STATUS_OPTIONS}
          onChange={(value) => formik.setFieldValue("status", value)}
          error={formik.touched.status ? formik.errors.status : undefined}
          style={{ marginBottom: "0.5rem" }}
        />

        <CustomSelect
          label="Priority"
          value={formik.values.priority}
          options={PRIORITY_OPTIONS}
          onChange={(value) => formik.setFieldValue("priority", value)}
          error={formik.touched.priority ? formik.errors.priority : undefined}
          style={{ marginBottom: "0.5rem" }}
        />

        <ChipInput
          label="Tags"
          value={formik.values.tags}
          onChange={(value) => formik.setFieldValue("tags", value)}
          error={
            formik.touched.tags && typeof formik.errors.tags === "string"
              ? formik.errors.tags
              : undefined
          }
        />

        <CustomButton
          type="submit"
          style={{ marginTop: "20px" }}
          loading={isLoading}
          disabled={isLoading}
        >
          Create Task
        </CustomButton>
      </form>
    </>
  );
};

export default CreateTaskForm;
