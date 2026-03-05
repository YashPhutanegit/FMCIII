import React, { useState, useEffect } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import api from '../../services/api';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SortableItem = ({ id, application }: { id: string, application: any }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-3 cursor-grab active:cursor-grabbing">
      <h4 className="font-medium text-slate-900">{application.startup?.name || 'Unknown Startup'}</h4>
      <p className="text-xs text-slate-500 mt-1">Submitted: {new Date(application.submittedAt).toLocaleDateString()}</p>
    </div>
  );
};

export default function Applications() {
  const [applications, setApplications] = useState<any[]>([]);
  const [columns, setColumns] = useState({
    APPLIED: [] as any[],
    INTERVIEW: [] as any[],
    SELECTED: [] as any[],
  });

  useEffect(() => {
    api.get('/applications').then((res) => {
      const apps = res.data;
      setApplications(apps);
      setColumns({
        APPLIED: apps.filter((a: any) => a.status === 'APPLIED'),
        INTERVIEW: apps.filter((a: any) => a.status === 'INTERVIEW'),
        SELECTED: apps.filter((a: any) => a.status === 'SELECTED'),
      });
    });
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;
    if (!over) return;

    // Simplified drag and drop for preview
    // In a real app, you'd handle moving between columns properly
    console.log('Dragged', active.id, 'over', over.id);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mb-6 flex items-center gap-4">
        <Link to="/" className="p-2 hover:bg-slate-200 rounded-full transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="text-2xl font-bold text-slate-900">Application Funnel</h1>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(columns).map(([status, items]) => (
            <div key={status} className="bg-slate-100 p-4 rounded-xl border border-slate-200">
              <h3 className="font-semibold text-slate-700 mb-4 flex justify-between items-center">
                {status} <span className="bg-slate-200 text-slate-600 text-xs py-1 px-2 rounded-full">{items.length}</span>
              </h3>
              <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
                <div className="min-h-[200px]">
                  {items.map(app => (
                    <SortableItem key={app.id} id={app.id} application={app} />
                  ))}
                  {items.length === 0 && <div className="text-sm text-slate-400 text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">No applications</div>}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>
      </DndContext>
    </div>
  );
}
