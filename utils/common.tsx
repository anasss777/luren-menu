export const convertToKebabCase = (str: string): string => {
  return str
    .trim() // Remove any leading or trailing spaces
    .toLowerCase() // Convert to lowercase
    .replace(/ /g, "-") // Replace spaces with hyphens
    .replace(/[^\w\-]+/g, ""); // Remove any non-word characters except for hyphens
};
