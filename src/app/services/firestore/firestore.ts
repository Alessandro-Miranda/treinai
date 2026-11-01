import { app } from '@/core/firebase/firebase.config';
import { Service } from '@angular/core';
import {
  doc,
  DocumentData,
  DocumentReference,
  getFirestore,
  PartialWithFieldValue,
  setDoc,
} from 'firebase/firestore';

interface IAddDocumentParams {
  collection: string;
  collectionId: string;
  data: PartialWithFieldValue<DocumentData>;
}

interface IGetDocumentParams {
  collection: string;
  collectionId: string;
}

@Service()
export class Firestore {
  private readonly _db = getFirestore(app);

  addDocument({ collection, collectionId, data }: IAddDocumentParams): Promise<void> {
    const docRef = this._getDocRef({ collection, collectionId });
    return setDoc(docRef, data);
  }

  private _getDocRef({
    collection,
    collectionId,
  }: IGetDocumentParams): DocumentReference<DocumentData, DocumentData> {
    return doc(this._db, collection, collectionId);
  }
}
