exports.handler = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Portfolio API is running!" })
  };
};
