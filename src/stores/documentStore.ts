import {create} from 'zustand';
import {Document, Artboard, UUID} from '@/types';
import {v4 as uuidv4} from 'uuid';

interface DocumentState {
  documents: Document[];
  currentDocumentId: UUID | null;
  currentArtboardId: UUID | null;

  // Actions
  createDocument: (title: string) => UUID;
  deleteDocument: (id: UUID) => void;
  updateDocument: (id: UUID, updates: Partial<Document>) => void;
  setCurrentDocument: (id: UUID | null) => void;
  setCurrentArtboard: (id: UUID | null) => void;
  addArtboard: (documentId: UUID, artboard: Omit<Artboard, 'id' | 'order'>) => UUID;
  updateArtboard: (artboardId: UUID, updates: Partial<Artboard>) => void;
  deleteArtboard: (artboardId: UUID) => void;
  getCurrentDocument: () => Document | null;
  getCurrentArtboard: () => Artboard | null;
}

export const useDocumentStore = create<DocumentState>((set, get) => ({
  documents: [],
  currentDocumentId: null,
  currentArtboardId: null,

  createDocument: (title: string) => {
    const id = uuidv4();
    const now = new Date().toISOString();

    const newDocument: Document = {
      id,
      title,
      createdAt: now,
      updatedAt: now,
      artboards: [],
    };

    set((state) => ({
      documents: [...state.documents, newDocument],
    }));

    return id;
  },

  deleteDocument: (id: UUID) => {
    set((state) => ({
      documents: state.documents.filter((doc) => doc.id !== id),
      currentDocumentId: state.currentDocumentId === id ? null : state.currentDocumentId,
    }));
  },

  updateDocument: (id: UUID, updates: Partial<Document>) => {
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id
          ? {...doc, ...updates, updatedAt: new Date().toISOString()}
          : doc
      ),
    }));
  },

  setCurrentDocument: (id: UUID | null) => {
    set({currentDocumentId: id});
  },

  setCurrentArtboard: (id: UUID | null) => {
    set({currentArtboardId: id});
  },

  addArtboard: (documentId: UUID, artboard: Omit<Artboard, 'id' | 'order'>) => {
    const id = uuidv4();
    const document = get().documents.find((doc) => doc.id === documentId);
    const order = document?.artboards.length || 0;

    const newArtboard: Artboard = {
      ...artboard,
      id,
      order,
    };

    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === documentId
          ? {
              ...doc,
              artboards: [...doc.artboards, newArtboard],
              updatedAt: new Date().toISOString(),
            }
          : doc
      ),
    }));

    return id;
  },

  updateArtboard: (artboardId: UUID, updates: Partial<Artboard>) => {
    set((state) => ({
      documents: state.documents.map((doc) => ({
        ...doc,
        artboards: doc.artboards.map((artboard) =>
          artboard.id === artboardId ? {...artboard, ...updates} : artboard
        ),
        updatedAt: new Date().toISOString(),
      })),
    }));
  },

  deleteArtboard: (artboardId: UUID) => {
    set((state) => ({
      documents: state.documents.map((doc) => ({
        ...doc,
        artboards: doc.artboards.filter((artboard) => artboard.id !== artboardId),
        updatedAt: new Date().toISOString(),
      })),
      currentArtboardId: state.currentArtboardId === artboardId ? null : state.currentArtboardId,
    }));
  },

  getCurrentDocument: () => {
    const {documents, currentDocumentId} = get();
    return documents.find((doc) => doc.id === currentDocumentId) || null;
  },

  getCurrentArtboard: () => {
    const {currentArtboardId} = get();
    const currentDocument = get().getCurrentDocument();
    if (!currentDocument) return null;
    return currentDocument.artboards.find((artboard) => artboard.id === currentArtboardId) || null;
  },
}));
