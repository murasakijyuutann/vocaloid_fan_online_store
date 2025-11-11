import toast from "react-hot-toast";

export const checkLoginFormData = (data: {
  [k: string]: FormDataEntryValue;
}): boolean => {
  const validations: Array<{ condition: boolean; message: string }> = [
    { condition: !data?.email || data.email === "", message: "Please enter your email" },
    { condition: !data?.password || data.password === "", message: "Please enter your password" },
  ];

  for (const { condition, message } of validations) {
    if (condition) {
      toast.error(message);
      return false;
    }
  }

  return true;
};
