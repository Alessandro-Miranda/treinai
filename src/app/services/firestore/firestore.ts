import { app } from '@/core/firebase/firebase.config';
import { Service } from '@angular/core';
import {
  collection,
  doc,
  DocumentData,
  DocumentReference,
  getDocs,
  getFirestore,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { IAddDocumentParams, IFindAllParams, IGetDocumentParams } from './models/IFirestore';

@Service()
export class Firestore {
  private readonly _db = getFirestore(app);

  addDocument({ collection, collectionId, data }: IAddDocumentParams): Promise<void> {
    const docRef = this._getDocRef({ collection, collectionId });
    return setDoc(docRef, data);
  }

  async findAll<T extends DocumentData>({ collection, queryParams }: IFindAllParams): Promise<T[]> {
    const collectionRef = this._getCollectionRef(collection);
    const { fieldPath, operator, value } = queryParams;

    const q = query(collectionRef, where(fieldPath, operator, value));

    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => ({ uid: doc.id, ...(doc.data() as T) }));
  }

  private _getCollectionRef(collectionPath: string) {
    return collection(this._db, collectionPath);
  }

  private _getDocRef({
    collection,
    collectionId,
  }: IGetDocumentParams): DocumentReference<DocumentData, DocumentData> {
    return doc(this._db, collection, collectionId);
  }
}
