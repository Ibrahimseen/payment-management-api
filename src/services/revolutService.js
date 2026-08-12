export const processRevolutPayment = async (payment) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      transactionId: `REV-${Date.now()}`,
      status: "completed",
    };
  } catch (error) {
    return {
      success: false,
      status: "failed",
      error: error.message,
    };
  }
};