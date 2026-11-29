exports.handler = async function () {
  return {
    statusCode: 403,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      error: "Elf Balloon orders are now closed."
    })
  };
};
