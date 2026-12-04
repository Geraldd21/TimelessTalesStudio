
export function validateInquiry(name, email, service, message) {
  // var: stores the length of the user's name
  var nameLength = name.trim().length;

  // let: stores validation errors
  let errors = {};

  // const: fixed validation rules
  const minimumNameLength = 2;
  const minimumMessageLength = 10;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nameLength < minimumNameLength) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!service) {
    errors.service = "Please select a service.";
  }

  if (message.trim().length < minimumMessageLength) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}
