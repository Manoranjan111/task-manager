import { X, Link as LinkIcon, FileText, Calendar, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getTaskDetails } from '../services/api';
import { decryptPayload } from '../utils/decrypt-payload';

interface Attachment {
  file_url: string;
  public_id: string;
  position: number;
}

interface Link {
  url: string;
}

interface Task {
  _id: string;
  title: string;
  description?: string;
  attachments: Attachment[];
  links: Link[];
  createdAt: string;
  updatedAt: string;
}

interface TaskDetailsModalProps {
  taskId: string;
  isOpen: boolean;
  onClose: () => void;
}

const TaskDetailsModal = ({ taskId, isOpen, onClose }: TaskDetailsModalProps) => {
  if (!isOpen || !taskId) return null;
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [taskDetails, setTaskDetails] = useState<Task | null>(null);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        const res = await getTaskDetails(taskId);
        if (res.success) {
          const data = decryptPayload(res.data);
          setTaskDetails(data);
        }
      } catch (error) {
        console.error('Error fetching task details:', error);
      }
    };
    fetchTaskDetails();
  }, [taskId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="p-6 border-b flex justify-between items-start bg-gray-50">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{taskDetails?.title || "Task Details"}</h2>
            <div className="flex gap-4 mt-2 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                Created: {new Date(taskDetails?.createdAt || "").toLocaleDateString()}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">

          {/* Description */}
          <section>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {taskDetails?.description || "No description provided."}
            </p>
          </section>

          {/* Links Section */}
          {taskDetails?.links && taskDetails?.links?.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Relevant Links</h3>
              <div className="space-y-2">
                {taskDetails?.links?.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-200 text-blue-600 transition group"
                  >
                    <LinkIcon size={18} />
                    <span className="flex-1 truncate text-sm font-medium">{link.url}</span>
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Attachments Section */}
          {taskDetails?.attachments && taskDetails?.attachments?.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Attachments</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {taskDetails?.attachments
                  .sort((a, b) => a.position - b.position)
                  .map((file) => (
                    <div key={file.public_id} className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50">
                      <div className="bg-blue-100 p-2 rounded text-blue-600">
                        <FileText size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400">Position {file.position}</p>
                        <a
                          href={file.file_url}
                          target="_blank"
                          className="text-sm font-medium text-gray-700 truncate block hover:underline"
                        >
                          View Attachment
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;