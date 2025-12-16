import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to login page - middleware will handle authentication logic
  redirect('/login');
}
