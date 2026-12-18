export const WEB3FORMS_ACCESS_KEY = "1957f5b0-d2fa-400e-b21c-35842cff2e51";
export const WEB3FORMS_API_URL = "https://api.web3forms.com/submit";

/**
 * Submit form data to Web3Forms API
 * @param {Object|FormData} data - Form fields or FormData instance
 * @param {string} customSubject - Subject line for the email notification
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const sendWeb3Form = async (data, customSubject = "New Inquiry - Research Lens") => {
  try {
    let payload;
    const isFormData = typeof FormData !== "undefined" && data instanceof FormData;

    if (isFormData) {
      payload = data;
      if (!payload.has("access_key")) {
        payload.append("access_key", WEB3FORMS_ACCESS_KEY);
      }
      if (!payload.has("from_name")) {
        payload.append("from_name", "Research Lens / AEG Group");
      }
      if (!payload.has("subject")) {
        payload.append("subject", customSubject);
      }

      const response = await fetch(WEB3FORMS_API_URL, {
        method: "POST",
        body: payload
      });
      return await response.json();
    } else {
      payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        from_name: "Research Lens / AEG Group",
        subject: customSubject,
        ...data
      };

      const response = await fetch(WEB3FORMS_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      return await response.json();
    }
  } catch (error) {
    console.error("Web3Forms submission error:", error);
    return {
      success: false,
      message: error?.message || "Failed to submit form. Please try again."
    };
  }
};
