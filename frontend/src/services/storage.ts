export const getToken = () => localStorage.getItem("nv-token");

export const clearAuth = () => {
  localStorage.removeItem("nv-token");
  localStorage.removeItem("nv-user");
};

export const setLastResult = (result: unknown) => {
  localStorage.setItem("nv-last-result", JSON.stringify(result));
};

export const setLastImage = (imageUrl: string) => {
  localStorage.setItem("nv-last-image", imageUrl);
};

export const getLastResult = () => {
  const raw = localStorage.getItem("nv-last-result");
  return raw ? JSON.parse(raw) : null;
};

export const getLastImage = () => localStorage.getItem("nv-last-image");
