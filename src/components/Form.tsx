import { useFormik } from "formik";
import * as yup from "yup";
import type { ListProps } from "../App";


interface FormProps {
  onSubmit: (values: ListProps) => void;
  initialData?: ListProps | null;
}

export const Form = ({ onSubmit, initialData }: FormProps) => {
  const RoleOptions = ["frontend", "backend", "designer","fullstack"];
  const formik = useFormik({
    initialValues: initialData || {
      fullName: "",
      email: "",
      age: 0,
      role: "",
    },
    enableReinitialize: true,
    validationSchema: yup.object({
      fullName: yup.string().required("Full Name is required"),
      email: yup.string().email("Invalid email format").required("Email is required"),
      age: yup.number().min(10, "Age must be at least 10").max(99, "Age must be less than 99").required("Age is required"),
      role: yup.string().oneOf(RoleOptions, "Invalid Role").required("Role is required"),
    }),
    onSubmit: (values) => {
      onSubmit(values);
      // console.log("Form submitted with values:", values);
      formik.resetForm();
    },
  });

  return (
    <>
    <h1>Form</h1>
    <form onSubmit={formik.handleSubmit}>
      <input type="text" placeholder="Full Name" aria-label="fullName" value={formik.values.fullName} onChange={formik.handleChange} name="fullName" /><br />
      {formik.touched.fullName && formik.errors.fullName ? <div style={{color:'red'}}>Please enter a valid full name</div> : null}
      <input type="email" placeholder="Email" aria-label="email" value={formik.values.email} onChange={formik.handleChange} name="email" /><br/>
      {formik.touched.email && formik.errors.email ? <div style={{color:'red'}}>Please enter a valid email</div> : null}
      <input type="number" placeholder="Age" aria-label="age" value={formik.values.age} onChange={formik.handleChange} name="age" /><br/>
      {formik.touched.age && formik.errors.age ? <div style={{color:'red'}}>Please enter a valid age between 1-99</div> : null}
      <select aria-label='role' value={formik.values.role} onChange={formik.handleChange} name="role">
        <option value="">Select Role</option>
        {RoleOptions.map((option) => (
          <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
        ))}
      </select><br/>
      {formik.touched.role && formik.errors.role ? <div style={{color:'red'}}>Please select a valid role</div> : null}
      <button type="submit">Submit</button>
    </form>
    </>
  );
}