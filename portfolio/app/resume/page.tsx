import ResumeViewer from '@/components/resume/ResumeViewer';

export const metadata = {
  title: 'Resume | Shubham Nigam',
  description: 'View and download Shubham Nigam\'s resume.',
};

export default function ResumePage() {
  return (
    <main className="min-h-screen w-full pt-28 pb-12 flex justify-center items-start overflow-hidden bg-[#282a36]">
      <ResumeViewer />
    </main>
  );
}
