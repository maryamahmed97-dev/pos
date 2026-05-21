import { ErrorMessage, Field, Form, Formik, yupToFormErrors } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function LoginPage() {
  const intialValues = { email: "", password: "" };
  const loginschema = Yup.object({
    email: Yup.string().required().email(),
    password: Yup.string().required(),
  });
  const navigate = useNavigate();
  const handlelogin = (values) => {
    let data = {
      identifier: values.email,
      password: values.password,
    };
    let domain = "https://pos.skyready.online/api";
    let endpoint = "/auth/local";
    let url = domain + endpoint;
    axios
      .post(url, data)
      .then((res) => {
        let jwt = res.data.jwt;
        localStorage.setItem("token", jwt);
        let user = res.data.user;
        if (user.system_role == "Admin") {
          Navigate("/admin");
        } else if (user.system_role == "cashier") {
          Navigate("/cashier");
        } else if (user.system_role == "Restaurant") {
          Navigate("/inside");
        }
      })
      .catch((err) => {});

    console.log(data);
  };
  return (
    <div className="w-full h-dvh  flex justify-center items-center">
      <Formik
        onSubmit={handlelogin}
        initialValues={intialValues}
        validationSchema={loginschema}
      >
        <Form className="w-100 p-4 rounded shadow-2xl bg-white border flex flex-col gap-3">
          <h1>welcome Back , please login</h1>
          <Field
            name="email"
            className="input w-full "
            placeholder="please enter your email"
          />

          <ErrorMessage name="email" className="text-red-500" component={"p"} />
          <Field
            name="password"
            className="input w-full "
            placeholder="please enter your password"
          />
          <ErrorMessage
            name="password"
            className="text-red-500"
            component={"p"}
          />
          <button type="submit" className="btn btn-primary w-full">
            Login
          </button>
        </Form>
      </Formik>
    </div>
  );
}
