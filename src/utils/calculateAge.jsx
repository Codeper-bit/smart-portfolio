/**
 * Calculate age from a birth date string (YYYY-MM-DD) or Date object.
 * @param {string|Date} birthDate
 * @returns {number} age in full years
 */
function calculateAge(birthDate) {
  const birth = birthDate instanceof Date ? birthDate : new Date(birthDate);
  if (Number.isNaN(birth.getTime())) {
    return 0;
  }

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }

  return age;
}

export default calculateAge;
