const getImagePrefix = () => {
  return process.env.NODE_ENV === "production"
    ? "/SYSTEMMINDS/"
    : "";
};

export { getImagePrefix };
 
