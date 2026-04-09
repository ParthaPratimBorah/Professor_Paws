import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus } from 'lucide-react';
import { UserState } from '../../types';

interface SubjectManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: UserState;
  deleteSubject: (id: string) => void;
  addSubject: () => void;
  newSubjectName: string;
  setNewSubjectName: (s: string) => void;
  newSubjectColor: string;
  setNewSubjectColor: (s: string) => void;
}

export const SubjectManagerModal = ({
  isOpen,
  onClose,
  state,
  deleteSubject,
  addSubject,
  newSubjectName,
  setNewSubjectName,
  newSubjectColor,
  setNewSubjectColor
}: SubjectManagerModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-app-text/45 backdrop-blur-sm z-[200] flex items-center justify-center p-6"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-[28px] p-6 max-w-sm w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl">Manage Subjects</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 mb-6 overflow-y-auto pr-2 flex-1">
              {state.subjects.map(sub => (
                <div key={sub.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: sub.color }} />
                    <span className="font-bold text-sm">{sub.name}</span>
                  </div>
                  {state.subjects.length > 1 && (
                    <button 
                      onClick={() => deleteSubject(sub.id)}
                      className="p-2 text-clay hover:bg-clay-light/20 rounded-xl transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-4">
              <p className="text-[10px] font-black text-app-text-light uppercase">Add New Subject</p>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Subject name..."
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-sage-dark outline-none"
                />
                <input 
                  type="color" 
                  value={newSubjectColor}
                  onChange={(e) => setNewSubjectColor(e.target.value)}
                  className="w-10 h-10 rounded-xl border-none p-0 overflow-hidden cursor-pointer"
                />
              </div>
              <button 
                onClick={addSubject}
                disabled={!newSubjectName.trim()}
                className="w-full py-3 bg-sage-dark text-white rounded-xl font-bold text-sm shadow-md disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={18} /> Add Subject
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
