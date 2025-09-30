const getImagePrefix = () => {
  const isGithubPages = process.env.DEPLOY_TARGET === "gh-pages";
  return isGithubPages ? "/SYSTEMMINDS/" : "";
};

export { getImagePrefix };
 
