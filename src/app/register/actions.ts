import axios from "axios";

export async function registerUser(prevState: any, formData: FormData) {
  console.log("Form Data:", Object.fromEntries(formData.entries()));
  console.log("Previous State:", prevState);
  const email = formData.get("email") as string;
  const password = formData.get("password");
  const name = formData.get("name");
  const errors: Record<string, string> = {};
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  if (!email) {
    errors.email = "Email is required";
  }
  if (!name) {
    errors.name = "Name is required";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  if (email && !regex.test(email)) {
    errors.email = "Please provide valid email.";
  }
  if (password && !passwordRegex.test(password as string)) {
    errors.password =
      "Please provide valid password that contains one alpha, number and special char.";
  }
  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  try {
    const user = await axios({
      url: "/api/auth/register",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: { email: email, password: password, name: name },
    });

    console.log("User registered successfully:", user.data);
    return user
  } catch (error) {
    console.error("Error during registration:", error);
    return {
      // errors: ,
    };
  }
  // return { success: "User registered successfully" };
}
