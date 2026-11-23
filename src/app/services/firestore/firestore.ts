import { app } from '@/core/firebase/firebase.config';
import { Service } from '@angular/core';
import {
  addDoc,
  collection,
  doc,
  DocumentData,
  DocumentReference,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  IAddDocumentParams,
  IFindAllParams,
  IGetDocumentParams,
  IUpdateDocParams,
} from './models/IFirestore';

@Service()
export class Firestore {
  private readonly _db = getFirestore(app);

  async addDocument<T extends DocumentData>({
    collection,
    collectionId,
    data,
  }: IAddDocumentParams<T>): Promise<string> {
    if (collectionId) {
      const docRef = this._getDocRef<T>({ collection, documentId: collectionId });
      return setDoc(docRef, data).then(() => docRef.id);
    }

    return addDoc(this._getCollectionRef(collection), data).then((docRef) => docRef.id);
  }

  async getDocument<T extends DocumentData>({
    collection,
    documentId,
  }: IGetDocumentParams): Promise<T | undefined> {
    const docRef = this._getDocRef<T>({ collection, documentId });
    const docSnapshot = await getDoc(docRef);

    if (!docSnapshot.exists()) return undefined;

    return { uid: docSnapshot.id, ...(docSnapshot.data() as T) };
  }

  async findAll<T extends DocumentData>({ collection, queryParams }: IFindAllParams): Promise<T[]> {
    const collectionRef = this._getCollectionRef(collection);
    const q = query(collectionRef, ...this._getWhereConstraints(queryParams));

    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => ({ uid: doc.id, ...(doc.data() as T) }));
  }

  async findOne<T extends DocumentData>({
    collection,
    queryParams,
  }: IFindAllParams): Promise<T | undefined> {
    const collectionRef = this._getCollectionRef(collection);
    const q = query(collectionRef, ...this._getWhereConstraints(queryParams), limit(1));
    const querySnapshot = await getDocs(q);
    const document = querySnapshot.docs[0];

    if (!document) return undefined;

    return { uid: document.id, ...(document.data() as T) };
  }

  async update<T extends DocumentData>({
    collection,
    data,
    documentId,
  }: IUpdateDocParams<T>): Promise<void> {
    const docRef = this._getDocRef({ collection, documentId });

    return updateDoc(docRef, { ...data });
  }

  private _getCollectionRef(collectionPath: string) {
    return collection(this._db, collectionPath);
  }

  private _getWhereConstraints(queryParams: IFindAllParams['queryParams']) {
    const filters = Array.isArray(queryParams) ? queryParams : [queryParams];

    return filters.map(({ fieldPath, operator, value }) => where(fieldPath, operator, value));
  }

  private _getDocRef<T extends DocumentData>({
    collection,
    documentId,
  }: IGetDocumentParams): DocumentReference<T, DocumentData> {
    return doc(this._db, collection, documentId) as DocumentReference<T, DocumentData>;
  }
}
