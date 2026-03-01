
import { PipelineStage, Contact } from './types';

export const PIPELINE_STAGES: PipelineStage[] = [
  { id: 'prospect', title: 'Prospecto', color: 'bg-blue-100 text-blue-700' },
  { id: 'qualification', title: 'Calificación', color: 'bg-purple-100 text-purple-700' },
  { id: 'proposal', title: 'Propuesta', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'negotiation', title: 'Negociación', color: 'bg-orange-100 text-orange-700' },
  { id: 'closed', title: 'Cerrado', color: 'bg-green-100 text-green-700' },
];

export const INITIAL_CONTACTS: Contact[] = [];

// Standard "Mystery Person" avatar for manual or missing profile pictures
export const DEFAULT_AVATAR = "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y";
