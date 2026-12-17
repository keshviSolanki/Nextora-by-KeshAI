import React, { useState } from "react";
import { Award, Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import ProfileModal from "./ProfileModal";

const EMPTY_CERT = {
  type: "Certification",
  name: "",
  organization: "",
  issueDate: "",
  expirationDate: "",
  credentialId: "",
  credentialUrl: "",
};

const CertificationsSection = ({ certifications, onChange }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_CERT);

  const openAdd = () => {
    setEditingId(null);
    setFormData(EMPTY_CERT);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setFormData(item);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    onChange(certifications.filter((c) => c.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      credentialUrl: formData.credentialUrl.trim(),
    };

    if (editingId) {
      onChange(
        certifications.map((c) =>
          c.id === editingId ? { ...payload, id: editingId } : c,
        ),
      );
    } else {
      onChange([...certifications, { ...payload, id: `cert-${Date.now()}` }]);
    }
    setModalOpen(false);
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between border-b border-[#EFEFED] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
            <Award className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Certifications & Achievements ({certifications.length})
            </h3>
            <p className="text-[11px] text-[#6B6B66]">
              Verified credentials, hackathon honors, awards & recognitions
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B1B1B] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#2E2E2E] transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5 text-[#fb852b]" />
          <span>Add Record</span>
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-6 text-center">
          <p className="text-xs font-bold text-[#1B1B1B]">
            No certifications or awards added yet
          </p>
          <p className="mt-1 text-[11px] text-[#6B6B66]">
            Add cloud certifications, course completions, or competition awards.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {certifications.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <span
                  className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold ${
                    item.type === "Award / Achievement"
                      ? "bg-[#1B1B1B] text-[#fb852b]"
                      : "bg-[#FFF1E5] text-[#D96511]"
                  }`}
                >
                  {item.type}
                </span>
                <h4 className="text-xs sm:text-sm font-extrabold text-[#1B1B1B]">
                  {item.name}
                </h4>
                <p className="text-xs text-[#52524E]">{item.organization}</p>
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#6B6B66] pt-0.5">
                  {item.issueDate && <span>Issued: {item.issueDate}</span>}
                  {item.expirationDate && (
                    <span>• Expires: {item.expirationDate}</span>
                  )}
                  {item.credentialId && <span>• ID: {item.credentialId}</span>}
                </div>
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#fb852b] hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label="Edit record"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-[#fb852b] hover:text-[#D96511] cursor-pointer"
                >
                  <Pencil className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete record"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-red-300 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <ProfileModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          editingId
            ? "Edit Certification / Achievement"
            : "Add Certification or Achievement"
        }
        subtitle="Include credential links only if publicly verifiable."
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Record Type
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              >
                <option value="Certification">Certification</option>
                <option value="Award / Achievement">Award / Achievement</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Title / Certification Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., AWS Certified Cloud Practitioner"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Issuing Organization *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Amazon Web Services / Hackathon Host"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Issue Date
              </label>
              <input
                type="month"
                value={formData.issueDate}
                onChange={(e) =>
                  setFormData({ ...formData, issueDate: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Expiration Date (Optional)
              </label>
              <input
                type="month"
                value={formData.expirationDate}
                onChange={(e) =>
                  setFormData({ ...formData, expirationDate: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Credential ID (Optional)
              </label>
              <input
                type="text"
                placeholder="Certificate / Badge ID"
                value={formData.credentialId}
                onChange={(e) =>
                  setFormData({ ...formData, credentialId: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Credential URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.credentialUrl}
              onChange={(e) =>
                setFormData({ ...formData, credentialUrl: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#EFEFED]">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#E5E5E2] px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
            >
              Save Record
            </button>
          </div>
        </form>
      </ProfileModal>
    </div>
  );
};

export default CertificationsSection;
