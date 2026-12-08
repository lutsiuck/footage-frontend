export const toFormData = (data: any): FormData | undefined => {
  if (!data) return;

  const formData = new FormData();

  for (const key of Object.keys(data)) {
    const value = data[key];

    if (value instanceof File) {
      formData.append(key, value);
    }
  }

  return formData;
}