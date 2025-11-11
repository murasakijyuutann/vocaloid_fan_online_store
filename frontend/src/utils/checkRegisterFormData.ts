import toast from "react-hot-toast";

export const checkRegisterFormData = (data: {
  [k: string]: FormDataEntryValue;
}): boolean => {
  const validations: Array<{ condition: boolean; message: string }> = [
    { condition: !data?.name || data.name === "", message: "Please enter your name" },
    { condition: !data?.lastname || data.lastname === "", message: "Please enter your lastname" },
    { condition: !data?.email || data.email === "", message: "Please enter your email" },
    { condition: !data?.password || data.password === "", message: "Please enter your password" },
    { condition: data?.password !== data?.confirmPassword, message: "Passwords do not match" },
  ];

  for (const { condition, message } of validations) {
    if (condition) {
      toast.error(message);
      return false;
    }
  }

  return true;
};

