import Modal from '@/components/ui/Modal';
import ResumeViewer from '@/components/resume/ResumeViewer';

export default function ResumeModal() {
  return (
    <Modal>
      <ResumeViewer isModal={true} />
    </Modal>
  );
}
