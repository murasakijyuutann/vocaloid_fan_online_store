import toast from "react-hot-toast";

export const checkCheckoutFormData = (checkoutData: {
  data: { [k: string]: FormDataEntryValue };
  products: ProductInCart[];
  subtotal: number;
}): boolean => {
  const { data, products, subtotal } = checkoutData;

  // Define required fields with custom messages
  const requiredFields: Record<string, string> = {
    address: "Address is required",
    apartment: "Apartment is required",
    cardNumber: "Card number is required",
    city: "City is required",
    company: "Company is required",
    country: "Country is required",
    cvc: "CVC is required",
    emailAddress: "Email address is required",
    expirationDate: "Expiration date is required",
    firstName: "First name is required",
    lastName: "Last name is required",
    nameOnCard: "Name on card is required",
    paymentType: "Payment type is required",
    phone: "Phone is required",
    postalCode: "Postal code is required",
    region: "Region is required",
  };

  // Loop through and validate
  for (const [field, message] of Object.entries(requiredFields)) {
    if (!data[field] || data[field] === "") {
      toast.error(message);
      return false;
    }
  }

  // Extra validations
  if (!products.length) {
    toast.error("Products are required");
    return false;
  }

  if (subtotal <= 0) {
    toast.error("Subtotal is required");
    return false;
  }

  return true;
};
