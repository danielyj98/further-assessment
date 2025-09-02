import axios from "axios";
const SERVER_URL = "http://localhost:3000/api";

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.(com|net|org)$/;
  return email === "" ? true : regex.test(email);
};

export const validatePhone = (phone) => {
  const regex = /^\+?\d{10}$/;
  return phone === "" ? true : regex.test(phone);
};

export const formatPhoneNumber = (phoneNumber) => {
  // Strip non-numeric
  const digits = phoneNumber.replace(/\D/g, "").slice(0, 10);

  let formatted = digits;
  if (digits.length > 3 && digits.length <= 6) {
    formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  } else if (digits.length > 6) {
    formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  } else if (digits.length > 0) {
    formatted = `(${digits}`;
  }

  return { raw: digits, display: formatted };
};

export const postLead = async (firstName, lastName, email, phoneNumber, setResponseStatus) => {
  // Push to dataLayer for Google Analytics
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "user_form_submit",
    formData: { firstName, lastName, email, phoneNumber },
  });

  try {
    // Send data to proxy server, which forwards to Zapier
    const response = await axios.post(`${SERVER_URL}/zapier-trigger`, {
      firstName,
      lastName,
      email,
      phoneNumber,
    });

    console.log("Proxy response:", response.data);
    setResponseStatus("success");
  } catch (error) {
    console.error("Error sending to proxy:", error);
    setResponseStatus("error");
  }
};

export const imgSrc =
  "https://cdn.prod.website-files.com/659d7a614547395209129493/659d7f03d0f0964a1827a48b_New%20Logo.svg";

export const getPhoneNumbers = async (phoneNumber, setDuplicatePhoneNumber) => {
  try {
    const { data } = await axios.get(`${SERVER_URL}/get-phones`);
    if (data.includes(phoneNumber)) setDuplicatePhoneNumber(true);
  } catch (error) {
    console.error("Error fetching phone numbers", error);
  }
};
