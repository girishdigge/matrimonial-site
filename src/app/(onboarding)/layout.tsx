export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='max-w-2xl mx-auto py-8 px-4'>{children}</div>
    </div>
  );
}
