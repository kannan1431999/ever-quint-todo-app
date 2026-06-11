import * as Yup from "yup";

export const taskValidationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .max(50, "Maximum 50 characters"),

  description: Yup.string().required("Description is required"),

  status: Yup.string().required("Status is required"),

  priority: Yup.string().required("Priority is required"),

  assignee: Yup.string().required("Assignee is required"),

  tags: Yup.array().of(Yup.string()).min(1, "Select at least one tag"),
});
