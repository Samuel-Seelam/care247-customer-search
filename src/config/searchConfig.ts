export const searchConfig = {
  fields: {
    firstName: {
      uiType: "input",
      label: "First Name",
      placeholder: "Enter first name",
      renderOrder: 1,
    },
    lastName: {
      uiType: "input",
      label: "Last Name",
      placeholder: "Enter last name",
      renderOrder: 2,
    },
    dateOfBirth: {
      uiType: "date",
      label: "Date of Birth",
      renderOrder: 3,
    },
  },
  results: ["firstName", "lastName", "dateOfBirth", "phones", "emails"],
};
