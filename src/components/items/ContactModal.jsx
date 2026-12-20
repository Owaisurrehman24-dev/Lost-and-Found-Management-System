import { ShieldCheck } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { CONTACT_POLICY_APPROVED } from '../../utils/config';

// Opened by the "Contact Owner" button.
// The architecture document says the safe contact method is still an OPEN DECISION, so no
// email, phone or other private details are shown until a policy is approved.
// When a policy is approved, set CONTACT_POLICY_APPROVED to true in utils/config.js
// and replace the content below with the real contact flow.
export default function ContactModal({ open, onClose, item }) {
  return (
    <Modal open={open} onClose={onClose} title="Contact the poster">
      <div className="flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-sm text-slate-600">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
        <p>
          {CONTACT_POLICY_APPROVED
            ? `You can contact ${item?.authorName} about "${item?.title}".`
            : 'To protect everyone\u2019s privacy, personal contact details are not shown yet. A safe way to contact posters (for example in-app messages) will be added once the contact policy is approved.'}
        </p>
      </div>
      <div className="mt-5 flex justify-end">
        <Button onClick={onClose}>Got it</Button>
      </div>
    </Modal>
  );
}
