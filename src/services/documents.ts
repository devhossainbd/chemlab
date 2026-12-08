import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { deleteObject, ref, uploadBytes } from 'firebase/storage';
import { Platform } from 'react-native';
import { getFirebaseDatabase, getFirebaseStorage, getFirebaseUser } from './firebase';

export type SavedDocument = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  createdAt: Date | null;
};

type UploadDocumentInput = {
  name: string;
  uri: string;
  mimeType?: string | null;
  size?: number;
  webFile?: Blob;
};

const MAX_FILE_SIZE = 20 * 1024 * 1024;

function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export async function uploadDocument(input: UploadDocumentInput) {
  const user = await getFirebaseUser();
  const database = getFirebaseDatabase();
  const storage = getFirebaseStorage();
  const documentRef = doc(collection(database, 'users', user.uid, 'documents'));
  const storagePath = `users/${user.uid}/documents/${documentRef.id}/${safeFileName(input.name)}`;
  let data: Blob | Uint8Array;
  if (input.webFile) {
    data = input.webFile;
  } else if (Platform.OS === 'web') {
    throw new Error('The browser did not provide access to the selected file. Please select it again.');
  } else {
    const { File } = await import('expo-file-system');
    data = new Uint8Array(await new File(input.uri).arrayBuffer());
  }
  const size = input.size ?? (data instanceof Uint8Array ? data.byteLength : data.size);

  if (size <= 0) throw new Error('The selected file is empty.');
  if (size > MAX_FILE_SIZE) throw new Error('Files must be 20 MB or smaller.');

  const storageRef = ref(storage, storagePath);
  await uploadBytes(storageRef, data, { contentType: input.mimeType || 'application/octet-stream' });

  try {
    await setDoc(documentRef, {
      ownerId: user.uid,
      name: input.name,
      mimeType: input.mimeType || 'application/octet-stream',
      size,
      storagePath,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    try {
      await deleteObject(storageRef);
    } catch (cleanupError) {
      const cleanupMessage = cleanupError instanceof Error ? cleanupError.message : String(cleanupError);
      const uploadMessage = error instanceof Error ? error.message : String(error);
      throw new Error(`Document metadata could not be saved (${uploadMessage}), and the uploaded file could not be removed (${cleanupMessage}).`);
    }
    throw error;
  }
}

export async function subscribeToDocuments(
  onDocuments: (documents: SavedDocument[]) => void,
  onError: (error: Error) => void
): Promise<Unsubscribe> {
  const user = await getFirebaseUser();
  const documentsQuery = query(
    collection(getFirebaseDatabase(), 'users', user.uid, 'documents'),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    documentsQuery,
    (snapshot) => {
      onDocuments(snapshot.docs.map((document) => {
        const data = document.data();
        return {
          id: document.id,
          name: data.name,
          mimeType: data.mimeType,
          size: data.size,
          createdAt: data.createdAt?.toDate() ?? null,
        };
      }));
    },
    (error) => onError(error)
  );
}
