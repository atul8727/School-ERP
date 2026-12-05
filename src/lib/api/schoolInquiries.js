git/**
 * Submit a school demo inquiry to the backend via the same-origin API route.
 *
 * @param {{ name: string, email: string, phone: string }} payload
 * @returns {Promise<object>}
 */
export async function submitSchoolInquiry({ name, email, phone }) {
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedPhone = typeof phone === 'string' ? phone.trim() : '';

  if (!trimmedName || !trimmedEmail || !trimmedPhone) {
    throw new Error('Please fill in Name, Email, and Phone.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    throw new Error('Please enter a valid phone number.');
  }

  const res = await fetch('/api/school-inquiries', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
    }),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok || data?.success === false) {
    throw new Error(data?.message || `Server error: ${res.status}`);
  }

  return data;
}
