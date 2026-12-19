function debounce(func, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Usage example:
const search = debounce((query) => console.log("Searching for:", query), 500);
search("J");
search("Ja");
search("JavaScript"); // Only this call executes after 500ms