import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  FIELD_LIMITS,
  type ReviewSubmissionInput,
  type VerifiedProjectInput,
} from '../utils/agencyHelpers';
import type { DeliveryMode, PackageName } from '../data/agencyData';

export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface ReviewRecord {
  reviewId: string;
  projectId: string;
  authorUid: string;
  customerName: string;
  businessName: string;
  packageName: PackageName;
  rating: number;
  feedback: string;
  status: ReviewStatus;
  moderatedBy: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface VerifiedProjectRecord {
  projectId: string;
  customerName: string;
  customerEmail: string;
  businessName: string;
  packageName: PackageName;
  deliveryMode: DeliveryMode;
  reviewSubmitted: boolean;
  createdBy: string;
  createdAt: Timestamp | null;
}

export async function upsertUserProfile(input: {
  uid: string;
  name: string;
  email: string;
  selectedPack: string;
  deliveryMode: DeliveryMode;
}): Promise<void> {
  const path = `users/${input.uid}`;
  const userRef = doc(db, 'users', input.uid);
  const safeName = input.name.trim().slice(0, 100) || 'Client';
  const safeEmail = input.email.trim().toLowerCase().slice(0, 200);
  const safePack = input.selectedPack.trim().slice(0, 100) || 'Signature — ₹5,000';

  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      await setDoc(userRef, {
        uid: input.uid,
        name: safeName,
        email: safeEmail,
        provider: 'google',
        selectedPack: safePack,
        deliveryMode: input.deliveryMode,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(userRef, {
        name: safeName,
        selectedPack: safePack,
        deliveryMode: input.deliveryMode,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserSelection(
  uid: string,
  selectedPack: string,
  deliveryMode: DeliveryMode
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      selectedPack: selectedPack.trim().slice(0, 100),
      deliveryMode,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function checkIsAdminDocument(uid: string): Promise<boolean> {
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeApprovedReviews(
  onData: (reviews: ReviewRecord[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const path = 'reviews';
  const q = query(
    collection(db, path),
    where('status', '==', 'approved'),
    limit(50)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ReviewRecord[] = snapshot.docs.map(
        (d) => d.data() as ReviewRecord
      );
      items.sort((a, b) => {
        const aSec = a.createdAt?.seconds ?? 0;
        const bSec = b.createdAt?.seconds ?? 0;
        return bSec - aSec;
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAllReviewsForAdmin(
  onData: (reviews: ReviewRecord[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const path = 'reviews';
  const q = query(collection(db, path), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ReviewRecord[] = snapshot.docs.map(
        (d) => d.data() as ReviewRecord
      );
      items.sort((a, b) => {
        const aSec = a.createdAt?.seconds ?? 0;
        const bSec = b.createdAt?.seconds ?? 0;
        return bSec - aSec;
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeVerifiedProjectsForAdmin(
  onData: (projects: VerifiedProjectRecord[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const path = 'verifiedProjects';
  const q = query(collection(db, path), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: VerifiedProjectRecord[] = snapshot.docs.map(
        (d) => d.data() as VerifiedProjectRecord
      );
      items.sort((a, b) => {
        const aSec = a.createdAt?.seconds ?? 0;
        const bSec = b.createdAt?.seconds ?? 0;
        return bSec - aSec;
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function fetchCustomerEligibleProjects(
  email: string
): Promise<VerifiedProjectRecord[]> {
  const path = 'verifiedProjects';
  const normalized = email.trim().toLowerCase();
  try {
    const q = query(
      collection(db, path),
      where('customerEmail', '==', normalized),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as VerifiedProjectRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchCustomerSubmittedReviews(
  uid: string
): Promise<ReviewRecord[]> {
  const path = 'reviews';
  try {
    const q = query(
      collection(db, path),
      where('authorUid', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ReviewRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function submitCustomerReviewAtomic(
  input: ReviewSubmissionInput,
  packageName: PackageName
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with Google before submitting a review.');
  }

  const projectId = input.projectId.trim();
  const reviewRef = doc(db, 'reviews', projectId);
  const projectRef = doc(db, 'verifiedProjects', projectId);

  try {
    const batch = writeBatch(db);
    batch.set(reviewRef, {
      reviewId: projectId,
      projectId,
      authorUid: uid,
      customerName: input.customerName.trim().slice(0, FIELD_LIMITS.customerNameMax),
      businessName: input.businessName.trim().slice(0, FIELD_LIMITS.businessNameMax),
      packageName,
      rating: Math.round(input.rating),
      feedback: input.feedback.trim().slice(0, FIELD_LIMITS.feedbackMax),
      status: 'pending',
      moderatedBy: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.update(projectRef, {
      reviewSubmitted: true,
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `reviews/${projectId}`);
  }
}

export async function createVerifiedProjectRecord(
  input: VerifiedProjectInput
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Admin authentication required.');
  }

  const projectId = input.projectId.trim();
  const path = `verifiedProjects/${projectId}`;
  try {
    const ref = doc(db, 'verifiedProjects', projectId);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      throw new Error(`Project ID "${projectId}" already exists.`);
    }

    await setDoc(ref, {
      projectId,
      customerName: input.customerName
        .trim()
        .slice(0, FIELD_LIMITS.projectCustomerNameMax),
      customerEmail: input.customerEmail
        .trim()
        .toLowerCase()
        .slice(0, FIELD_LIMITS.emailMax),
      businessName: input.businessName
        .trim()
        .slice(0, FIELD_LIMITS.projectBusinessNameMax),
      packageName: input.packageName,
      deliveryMode: input.deliveryMode,
      reviewSubmitted: false,
      createdBy: uid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('already exists')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function moderateReviewStatus(
  reviewId: string,
  nextStatus: ReviewStatus
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Admin authentication required.');
  }
  const path = `reviews/${reviewId}`;
  try {
    await updateDoc(doc(db, 'reviews', reviewId), {
      status: nextStatus,
      moderatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteReviewAndOptionallyUnlock(
  reviewId: string,
  unlockProject = false
): Promise<void> {
  const path = `reviews/${reviewId}`;
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
    if (unlockProject) {
      await updateDoc(doc(db, 'verifiedProjects', reviewId), {
        reviewSubmitted: false,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteVerifiedProjectRecord(
  projectId: string
): Promise<void> {
  const path = `verifiedProjects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'verifiedProjects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
