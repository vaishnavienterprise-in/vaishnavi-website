import { db } from '@/lib/firebase';

import {
  collection,
  doc,
  query,
  setDoc,
  updateDoc,
  deleteDoc,
  orderBy,
  onSnapshot,
  getDoc,
} from 'firebase/firestore';

import { Lead, Note } from '@/types';

export const subscribeToLeads = (
  callback: (leads: Lead[]) => void
) => {
  const q = query(
    collection(db, 'leads'),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const leads = snapshot.docs.map(
      (doc) =>
        ({
          ...doc.data(),
          id: doc.id,
        }) as Lead
    );

    callback(leads);
  });
};

export const getLead = async (
  id: string
): Promise<Lead | null> => {
  try {
    const docRef = doc(db, 'leads', id);

    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        ...docSnap.data(),
        id: docSnap.id,
      } as Lead;
    }

    return null;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const createLead = async (
  lead: Omit<
    Lead,
    'id' | 'createdAt' | 'updatedAt' | 'userId'
  >
) => {
  try {
    console.log('Creating lead...', lead);

    const newDocRef = doc(collection(db, 'leads'));

    const newLead = {
      ...lead,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      userId: 'vaishnavi-enterprise',
    };

    await setDoc(newDocRef, newLead);

    console.log('Lead created successfully');

    return newDocRef.id;
  } catch (err) {
    console.error('CREATE LEAD ERROR:', err);
    alert(JSON.stringify(err));
    throw err;
  }
};

export const updateLead = async (
  id: string,
  lead: Partial<Lead>
) => {
  try {
    const docRef = doc(db, 'leads', id);

    await updateDoc(docRef, {
      ...lead,
      updatedAt: Date.now(),
    });
  } catch (err) {
    console.error(err);
  }
};

export const deleteLead = async (id: string) => {
  try {
    const docRef = doc(db, 'leads', id);

    await deleteDoc(docRef);
  } catch (err) {
    console.error(err);
  }
};

export const addNote = async (
  leadId: string,
  text: string
) => {
  try {
    const newDocRef = doc(
      collection(db, `leads/${leadId}/notes`)
    );

    await setDoc(newDocRef, {
      text,
      createdAt: Date.now(),
      userId: 'vaishnavi-enterprise',
    });
  } catch (err) {
    console.error(err);
  }
};

export const subscribeToNotes = (
  leadId: string,
  callback: (notes: Note[]) => void
) => {
  const q = query(
    collection(db, `leads/${leadId}/notes`),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const notes = snapshot.docs.map(
      (doc) =>
        ({
          ...doc.data(),
          id: doc.id,
        }) as Note
    );

    callback(notes);
  });
};
