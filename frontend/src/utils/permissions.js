import { ROLES } from '../constants/roles';

export const permissions = {
  [ROLES.CITIZEN]: [
    'dashboard',
    'chat',
    'documents',
    'complaints',
    'rights',
    'scanner',
    'nearby-courts',
    'nearby-police',
    'nearby-legal-aid',
    'book-lawyer',
    'appointments',
    'chat-history',
    'saved-documents',
    'bookmarks',
    'notifications',
    'settings',
    'profile'
  ],
  [ROLES.LAWYER]: [
    'dashboard',
    'clients',
    'appointments',
    'calendar',
    'messages',
    'document-reviews',
    'templates',
    'case-notes',
    'availability',
    'payments',
    'reviews',
    'analytics',
    'notifications',
    'settings',
    'profile'
  ],
  [ROLES.ADMIN]: [
    'dashboard',
    'users',
    'lawyers',
    'approvals',
    'rights',
    'templates',
    'complaints',
    'appointments',
    'reports',
    'analytics',
    'ai-usage',
    'notifications',
    'audit-logs',
    'settings',
    'profile'
  ],
  [ROLES.GUEST]: [
    'landing',
    'rights',
    'faq',
    'nearby',
    'one-free-doc',
    'chat'
  ]
};

export const hasPermission = (role, permission) => {
  if (role === ROLES.ADMIN) return true; // Admin has everything
  return permissions[role]?.includes(permission) || false;
};

export default permissions;
