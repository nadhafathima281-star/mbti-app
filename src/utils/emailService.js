import emailjs from "emailjs-com";

export const sendResultEmail = async ({ to_name, to_email, mbti_result }) => {
  try {
    const templateParams = {
      from_name: "MindMatch Team",
      name:to_name,
      email: to_email,
      mbti_result:mbti_result,
      // description:description,
    };

    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    return { success: true };
  } catch (error) {
    console.error("Email send error:", error);
    return { success: false, error };
  }
};