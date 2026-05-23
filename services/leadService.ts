import { db, auth } from '@/lib/firebase';
import { collection, doc, query, where, setDoc, updateDoc, deleteDoc, orderBy, onSnapshot, getDoc } from 'firebase/firestore';
import { Lead, Note } from '@/types';
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors';

export const subscribeToLeads = (callback: (leads: Lead[]) => void) => {
  if (!auth.currentUser) return () => {};
  
  const q = query(collection(db, 'leads'), where('userId', '==', auth.currentUser.uid));
  
  return onSnapshot(q, (snapshot) => {
    const leads = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Lead));
    const sorted = leads.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0));
    callback(sorted);
  }, (err) => {
    handleFirestoreError(err, OperationType.LIST, 'leads');
  });
};

export const getLead = async (id: string): Promise<Lead | null> => {
  try {
    const docRef = doc(db, 'leads', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { ...docSnap.data(), id: docSnap.id } as Lead;
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `leads/${id}`);
  }
}

export const createLead = async (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => {
  if (!auth.currentUser) throw new Error('Not authenticated');
  try {
    const newDocRef = doc(collection(db, 'leads'));
    const newLead = {
      ...lead,
      userId: auth.currentUser.uid,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    await setDoc(newDocRef, newLead);
    return newDocRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'leads');
  }
};

export const updateLead = async (id: string, lead: Partial<Lead>) => {
  if (!auth.currentUser) throw new Error('Not authenticated');
  try {
    const docRef = doc(db, 'leads', id);
    await updateDoc(docRef, {
      ...lead,
      updatedAt: Date.now()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `leads/${id}`);
  }
};

export const deleteLead = async (id: string) => {
  try {
    const docRef = doc(db, 'leads', id);
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `leads/${id}`);
  }
};

export const addNote = async (leadId: string, text: string) => {
  if (!auth.currentUser) throw new Error('Not authenticated');
  try {
    const newDocRef = doc(collection(db, `leads/${leadId}/notes`));
    await setDoc(newDocRef, {
      text,
      createdAt: Date.now(),
      userId: auth.currentUser.uid
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `notes`);
  }
};

export const subscribeToNotes = (leadId: string, callback: (notes: Note[]) => void) => {
  if (!auth.currentUser) return () => {};
  
  const q = query(collection(db, `leads/${leadId}/notes`), orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (snapshot) => {
    const notes = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Note));
    callback(notes);
  }, (err) => {
    handleFirestoreError(err, OperationType.LIST, `notes`);
  });
};

export const getFullBackup = async () => {
  if (!auth.currentUser) throw new Error('Not authenticated');
  try {
    const q = query(collection(db, 'leads'), where('userId', '==', auth.currentUser.uid));
    const firestore = await import('firebase/firestore');
    const querySnapshot = await firestore.getDocs(q);
    const leads = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Lead));
    const backup: any = { leads: [], exportedAt: new Date().toISOString() };

    for (const lead of leads) {
      const notesQ = query(collection(db, `leads/${lead.id}/notes`), orderBy('createdAt', 'desc'));
      const notesSnapshot = await firestore.getDocs(notesQ);
      const notes = notesSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Note));
      backup.leads.push({ ...lead, notesHistory: notes });
    }

    return backup;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, 'backup');
  }
};
