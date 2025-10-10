import { toast } from 'react-toastify';

export function showErrorToast(error: any, fallback = 'An error occurred') {
  const message = error?.response?.data?.error || fallback;
  toast.error(message);
}
